import React, {
  useState,
  useEffect,
  useRef,
  useCallback,
} from "react";
import { useLocation, useNavigate } from "react-router-dom";
import HTMLFlipBook from "react-pageflip";
import * as pdfjsLib from "pdfjs-dist/build/pdf";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faChevronLeft,
  faChevronRight,
  faSpinner,
  faTriangleExclamation,
  faDownload,
  faXmark,
  faBookOpen,
} from "@fortawesome/free-solid-svg-icons";
import "../styles/components/emagazine.css";

// Self-hosted worker (copied from node_modules/pdfjs-dist/build/pdf.worker.min.js
// into the public/ folder) so PDF parsing runs off the main thread without
// relying on an external CDN.
pdfjsLib.GlobalWorkerOptions.workerSrc = `${process.env.PUBLIC_URL}/pdf.worker.min.js`;

// Scale at which PDF pages are rasterized before being handed to the flipbook.
const RENDER_SCALE = 2.5;
const DEFAULT_PDF = "/Files/e-magazine/e-magazine-2k25.pdf";

const Page = React.forwardRef(({ image, pageNumber }, ref) => (
  <div className="page-flip-page" ref={ref}>
    {image ? (
      <img src={image} alt={`Page ${pageNumber}`} draggable={false} />
    ) : (
      <div className="page-flip-placeholder">
        <FontAwesomeIcon icon={faSpinner} spin />
        <span>Page {pageNumber}</span>
      </div>
    )}
  </div>
));

// Pages rendered around the current one (behind / ahead), and how far
// away a rendered page may be before its image is released.
const RENDER_BEHIND = 2;
const RENDER_AHEAD = 5;
const KEEP_DISTANCE = 10;

const EMagazineViewer = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const bookRef = useRef(null);
  const pdfRef = useRef(null);
  const requestedRef = useRef(new Set());
  const urlsRef = useRef({});
  const aspectRatioRef = useRef(null);

  const [pageCount, setPageCount] = useState(0);
  const [images, setImages] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(0);
  const [bookSize, setBookSize] = useState({ width: 400, height: 560, portrait: false });

  const searchParams = new URLSearchParams(location.search);
  const src = searchParams.get("src") || DEFAULT_PDF;
  const title = searchParams.get("title") || "E-Magazine";

  useEffect(() => {
    document.title = title;
  }, [title]);

  const computeBookSize = useCallback((aspectRatio) => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const portrait = vw < 700;
    const availH = Math.max(vh - 130, 300);
    const availW = vw - 8;
    const maxPageW = portrait ? availW : availW / 2;
    const raw = Math.max(Math.min(maxPageW, availH / aspectRatio), 200);
    // Even integer sizes avoid half-pixel seams between pages.
    const width = Math.round(raw / 2) * 2;
    return { width, height: Math.round((width * aspectRatio) / 2) * 2, portrait };
  }, []);

  const releaseAll = () => {
    Object.values(urlsRef.current).forEach((u) => URL.revokeObjectURL(u));
    urlsRef.current = {};
    requestedRef.current = new Set();
  };

  // Open the document and read only the first page's size; pages are
  // rasterized lazily as the reader gets near them.
  useEffect(() => {
    let cancelled = false;
    let loadingTask = null;

    const open = async () => {
      setLoading(true);
      setError(null);
      setPageCount(0);
      setImages({});
      setCurrentPage(0);
      releaseAll();
      pdfRef.current = null;

      try {
        loadingTask = pdfjsLib.getDocument(src);
        const pdf = await loadingTask.promise;
        const first = await pdf.getPage(1);
        const vp = first.getViewport({ scale: 1 });
        if (cancelled) return;
        pdfRef.current = pdf;
        aspectRatioRef.current = vp.height / vp.width;
        setBookSize(computeBookSize(aspectRatioRef.current));
        setPageCount(pdf.numPages);
      } catch (err) {
        console.error("Error loading e-magazine PDF:", err);
        if (!cancelled) setError("Unable to load this e-magazine. Please try again later.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    open();
    return () => {
      cancelled = true;
      releaseAll();
      if (loadingTask) loadingTask.destroy();
      pdfRef.current = null;
    };
  }, [src, computeBookSize]);

  const renderPage = useCallback(async (index) => {
    const pdf = pdfRef.current;
    if (!pdf || requestedRef.current.has(index)) return;
    requestedRef.current.add(index);
    try {
      const page = await pdf.getPage(index + 1);
      const viewport = page.getViewport({ scale: RENDER_SCALE });
      const canvas = document.createElement("canvas");
      canvas.width = viewport.width;
      canvas.height = viewport.height;
      await page.render({ canvasContext: canvas.getContext("2d"), viewport }).promise;
      const blob = await new Promise((res) => canvas.toBlob(res, "image/jpeg", 0.92));
      canvas.width = 0;
      canvas.height = 0;
      // Document changed (or page evicted) while rendering.
      if (pdfRef.current !== pdf || !requestedRef.current.has(index) || !blob) return;
      const url = URL.createObjectURL(blob);
      urlsRef.current[index] = url;
      setImages((prev) => ({ ...prev, [index]: url }));
    } catch (err) {
      requestedRef.current.delete(index);
      if (pdfRef.current === pdf) console.error(`Failed to render page ${index + 1}`, err);
    }
  }, []);

  // Render the window around the current page and release far-away ones.
  useEffect(() => {
    if (!pageCount) return;
    const from = Math.max(0, currentPage - RENDER_BEHIND);
    const to = Math.min(pageCount - 1, currentPage + RENDER_AHEAD);
    for (let i = from; i <= to; i += 1) renderPage(i);

    const stale = Object.keys(urlsRef.current)
      .map(Number)
      .filter((i) => Math.abs(i - currentPage) > KEEP_DISTANCE);
    if (stale.length) {
      stale.forEach((i) => {
        URL.revokeObjectURL(urlsRef.current[i]);
        delete urlsRef.current[i];
        requestedRef.current.delete(i);
      });
      setImages((prev) => {
        const next = { ...prev };
        stale.forEach((i) => delete next[i]);
        return next;
      });
    }
  }, [currentPage, pageCount, renderPage]);

  useEffect(() => {
    let resizeTimer = null;
    const handleResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (aspectRatioRef.current == null) return;
        setBookSize((prev) => {
          const next = computeBookSize(aspectRatioRef.current);
          if (Math.abs(next.width - prev.width) < 2 && next.portrait === prev.portrait) return prev;
          return next;
        });
      }, 200);
    };
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
      clearTimeout(resizeTimer);
    };
  }, [computeBookSize]);

  const goPrev = useCallback(() => bookRef.current?.pageFlip()?.flipPrev(), []);
  const goNext = useCallback(() => bookRef.current?.pageFlip()?.flipNext(), []);
  const goTo = (n) => bookRef.current?.pageFlip()?.turnToPage(n);
  const onFlip = (e) => setCurrentPage(e.data);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [goPrev, goNext]);

  // navigate(-1) does nothing when the page was opened directly or in a
  // new tab (no history entry), so fall back to the home page.
  const handleBack = () => {
    if (window.opener) window.close();
    else if (location.key !== "default") navigate(-1);
    else navigate("/");
  };

  return (
    <section className="emag-root">
      <header className="emag-header">
        <h1 className="emag-title">
          <FontAwesomeIcon icon={faBookOpen} className="emag-title-icon" />
          {title}
        </h1>

        <div className="emag-actions">
          <a href={src} download className="emag-btn emag-btn-primary" aria-label="Download PDF">
            <FontAwesomeIcon icon={faDownload} />
            <span className="emag-btn-label">Download PDF</span>
          </a>
          <button type="button" onClick={handleBack} className="emag-btn emag-btn-close" aria-label="Close">
            <FontAwesomeIcon icon={faXmark} />
            <span className="emag-btn-label">Close</span>
          </button>
        </div>
      </header>

      <main className="emag-stage">
        {loading && (
          <div className="emag-status">
            <FontAwesomeIcon icon={faSpinner} spin size="2x" />
            <p>Opening e-magazine…</p>
          </div>
        )}

        {!loading && error && (
          <div className="emag-status emag-error">
            <FontAwesomeIcon icon={faTriangleExclamation} size="2x" />
            <p>{error}</p>
            <a href={src} download className="emag-btn emag-btn-primary">
              <FontAwesomeIcon icon={faDownload} /> Download PDF instead
            </a>
          </div>
        )}

        {!loading && !error && pageCount > 0 && (
          <>
            <div className="emag-book">
              <HTMLFlipBook
                key={`${bookSize.width}x${bookSize.height}-${bookSize.portrait}`}
                ref={bookRef}
                width={bookSize.width}
                height={bookSize.height}
                size="fixed"
                usePortrait={bookSize.portrait}
                startPage={Math.min(currentPage, pageCount - 1)}
                showCover
                mobileScrollSupport={false}
                onFlip={onFlip}
              >
                {Array.from({ length: pageCount }, (_, i) => (
                  <Page key={i} image={images[i]} pageNumber={i + 1} />
                ))}
              </HTMLFlipBook>
            </div>

            <div className="emag-controls">
              <button type="button" onClick={goPrev} disabled={currentPage === 0} className="emag-btn emag-round" aria-label="Previous page">
                <FontAwesomeIcon icon={faChevronLeft} />
              </button>
              <div className="emag-slider">
                <input
                  type="range"
                  min={1}
                  max={pageCount}
                  value={currentPage + 1}
                  onChange={(e) => goTo(Number(e.target.value) - 1)}
                  aria-label="Jump to page"
                />
                <span>Page {currentPage + 1} of {pageCount}</span>
              </div>
              <button type="button" onClick={goNext} disabled={currentPage >= pageCount - 1} className="emag-btn emag-round" aria-label="Next page">
                <FontAwesomeIcon icon={faChevronRight} />
              </button>
            </div>
          </>
        )}
      </main>
    </section>
  );
};

export default EMagazineViewer;
