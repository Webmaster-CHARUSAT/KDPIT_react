import React, { useState, useEffect, useCallback, useRef } from 'react';

// ---------------- Alumni Section to showcase alumni achievements and stories -----------------

const Alumni = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [visibleCount, setVisibleCount] = useState(() =>
    typeof window !== 'undefined' && window.innerWidth < 640 ? 2 : 4
  );
  const isJumpingRef = useRef(false);

  const alumni = [
    {
      id: 1,
      name: 'Aaditya Khetan',
      image: '/images/alumni/Aaditya_Khetan.webp',
      position: '',
      company: 'Swiggy',
      linkedin: 'https://www.linkedin.com/in/aaditya-khetan/',
      logo: '/images/alumni/logo/Swiggy.jpeg'
    },
    {
      id: 2,
      name: 'Aradhi Sadrani',
      image: '/images/alumni/Aradhi_Sadrani.webp',
      position: '',
      company: 'Amazon',
      linkedin: 'https://www.linkedin.com/in/aradhi-sadrani-3451a5160/',
      logo: '/images/alumni/logo/Amazon.png'
    },
    {
      id: 3,
      name: 'Ayush Gadhiya',
      image: '/images/alumni/Ayush_Gadhiya.webp',
      position: '',
      company: 'Sony',
      linkedin: 'https://www.linkedin.com/in/ayush-ghadiya-8982581a9/',
      logo: '/images/alumni/logo/Sony.png'
    },
    {
      id: 4,
      name: 'Chirag Mehta',
      image: '/images/alumni/Chirag_Mehta.webp',
      position: '',
      company: 'Microsoft',
      linkedin: 'https://www.linkedin.com/in/chiragmehta1409/',
      logo: '/images/alumni/logo/Microsoft.jpg'
    },
    {
      id: 5,
      name: 'Megha Goriya',
      image: '/images/alumni/Megha_Goriya.webp',
      position: '',
      company: 'IBM',
      linkedin: 'https://www.linkedin.com/in/megha-goriya-067/',
      logo: '/images/alumni/logo/IBM.png'
    },
    {
      id: 6,
      name: 'Tanvi Desai',
      image: '/images/alumni/Tanvi_Desai.webp',
      position: '',
      company: 'Google',
      linkedin: '#',
      logo: '/images/alumni/logo/Google.png'
    },
    {
      id: 7,
      name: 'Varun Sonavni',
      image: '/images/alumni/Varun_Sonavni.webp',
      position: '',
      company: 'Synder',
      linkedin: '#',
      logo: '/images/alumni/logo/Synder.jpeg'
    },
    {
      id: 8,
      name: 'Arjun Rupavatia',
      image: '/images/alumni/Arjun_Rupavatia.webp',
      position: '',
      company: 'Motorola',
      linkedin: 'https://www.linkedin.com/in/arjun-rupavatia/',
      logo: '/images/alumni/logo/Motorola.png'
    },
    {
      id: 9,
      name: 'Jeel Soni',
      image: '/images/alumni/Jeel_Soni.webp',
      position: '',
      company: 'Amazon',
      linkedin: 'https://www.linkedin.com/in/jeel-soni/',
      logo: '/images/alumni/logo/Amazon.png'
    },
    {
      id: 10,
      name: 'Mann Mehta',
      image: '/images/alumni/Mann_Mehta.webp',
      position: '',
      company: 'Google',
      linkedin: 'https://www.linkedin.com/in/mann-mehta-b3633b172/',
      logo: '/images/alumni/logo/Google.png'
    },
    {
      id: 11,
      name: 'Manush Parikh',
      image: '/images/alumni/Manush_Parikh.jpg',
      position: '',
      company: 'ScaleCapacity',
      linkedin: 'https://www.linkedin.com/in/manush-parikh/',
      logo: '/images/alumni/logo/ScaleCapacity.jpg'
    }
  ];

  const totalAlumni = alumni.length;
  const extendedAlumni = [...alumni, ...alumni.slice(0, visibleCount)];

  useEffect(() => {
    const updateVisibleCount = () => {
      setVisibleCount(window.innerWidth < 640 ? 2 : 4);
    };
    updateVisibleCount();
    window.addEventListener('resize', updateVisibleCount);
    return () => window.removeEventListener('resize', updateVisibleCount);
  }, []);

  useEffect(() => {
    if (currentIndex < totalAlumni) return;
    const resetTimer = setTimeout(() => {
      setIsAnimating(false);
      setCurrentIndex(0);
    }, 550);
    return () => clearTimeout(resetTimer);
  }, [currentIndex, totalAlumni]);

  const handleNextSlide = useCallback(() => {
    if (isJumpingRef.current) return;
    setIsAnimating(true);
    setCurrentIndex((prev) => {
      if (prev >= totalAlumni) {
        return prev;
      }
      return prev + 1;
    });
  }, [totalAlumni]);

  const handlePrevSlide = useCallback(() => {
    if (isJumpingRef.current) return;
    if (currentIndex === 0) {
      isJumpingRef.current = true;
      setIsAnimating(false);
      setCurrentIndex(totalAlumni);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setIsAnimating(true);
          setCurrentIndex(totalAlumni - 1);
          isJumpingRef.current = false;
        });
      });
      return;
    }
    setIsAnimating(true);
    setCurrentIndex((prev) => prev - 1);
  }, [currentIndex, totalAlumni]);

  const handleTrackTransitionEnd = (e) => {
    if (e.target !== e.currentTarget || e.propertyName !== 'transform') return;
    if (currentIndex >= totalAlumni) {
      setIsAnimating(false);
      setCurrentIndex(0);
    }
  };

  useEffect(() => {
    if (isHovered) return;
    const interval = setInterval(() => {
      handleNextSlide();
    }, 3000);
    return () => clearInterval(interval);
  }, [isHovered, handleNextSlide]);

  const handleSlideClick = (index) => {
    setIsAnimating(true);
    setCurrentIndex(index);
  };

  const activeDotIndex = currentIndex % totalAlumni;

  return (
    <section id="alumni" className="py-14 md:py-20 bg-white/70">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10 md:mb-16" data-aos="fade-up">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Notable Alumni</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-indigo-600 to-purple-600 mx-auto mb-6 rounded-full"></div>
          <p className="text-gray-600 text-sm sm:text-base max-w-2xl mx-auto">Our graduates have gone on to achieve remarkable success in their careers</p>
        </div>

        <div
          className="relative"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div className="overflow-hidden">
            <div
              onTransitionEnd={handleTrackTransitionEnd}
              className="flex"
              style={{
                transform: `translateX(-${currentIndex * (100 / visibleCount)}%)`,
                transition: isAnimating ? 'transform 500ms ease-in-out' : 'none',
              }}
            >
              {extendedAlumni.map((alum, index) => (
                <div
                  key={`${alum.id}-${index}`}
                  style={{ width: `${100 / visibleCount}%` }}
                  className="flex-shrink-0 px-3 md:px-4 flex flex-col items-center text-center group"
                >
                  <div className="relative mb-4">
                    <div className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 rounded-full overflow-hidden border-4 border-white shadow-lg group-hover:scale-105 transition-transform duration-300">
                      <img
                        src={alum.image}
                        alt={alum.name}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = `https://ui-avatars.com/api/?name=${alum.name}&background=6366f1&color=fff&size=128`;
                        }}
                      />
                    </div>
                    <a
                      href={alum.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="absolute bottom-0 right-0 bg-white rounded-full p-2 shadow-md hover:bg-indigo-50 transition-colors duration-300"
                    >
                      <svg className="w-4 h-4 text-indigo-600" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                      </svg>
                    </a>
                  </div>
                  <h3 className="text-sm font-semibold text-gray-800 mb-1">{alum.name}</h3>
                  {alum.logo && (
                    <img
                      src={alum.logo}
                      alt={`${alum.company} logo`}
                      className="w-20 h-10 object-contain opacity-80 group-hover:opacity-100 transition duration-300"
                      onError={(e) => {
                        e.target.style.display = 'none';
                      }}
                    />
                  )}
                  <p className="text-xs text-indigo-600 mb-1">{alum.position}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Slider Controls */}
          <div className="flex flex-wrap items-center justify-center mt-8 md:mt-12 gap-3 sm:gap-4">
            <button
              onClick={handlePrevSlide}
              className="p-2 rounded-full bg-indigo-600 text-white hover:bg-indigo-700 transition-colors duration-300"
              aria-label="Previous slide"
            >
              <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <div className="flex flex-wrap justify-center gap-1.5 sm:gap-2">
              {alumni.map((alum, index) => (
                <button
                  key={alum.id}
                  onClick={() => handleSlideClick(index)}
                  className={`h-2.5 sm:h-3 rounded-full transition-all duration-300 ${
                    activeDotIndex === index ? 'bg-indigo-600 w-5 sm:w-6' : 'bg-indigo-200 w-2.5 sm:w-3'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={handleNextSlide}
              className="p-2 rounded-full bg-indigo-600 text-white hover:bg-indigo-700 transition-colors duration-300"
              aria-label="Next slide"
            >
              <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Alumni;