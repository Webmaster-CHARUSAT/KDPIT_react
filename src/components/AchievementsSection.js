import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCalendarAlt,
  faTimesCircle,
} from "@fortawesome/free-solid-svg-icons";

import achievementsData from "../data/achievements.json";

const DEFAULT_YEAR = "2024-25";
const BASE_YEARS = ["2025-26", "2024-25"];
const INITIAL_VISIBLE_COUNT = 8;

const normalizeItems = (items = [], category) =>
  items.map((item) => ({
    ...item,
    category,
    year: item.year || DEFAULT_YEAR,
  }));

const interleaveItems = (students, faculty) => {
  const maxLen = Math.max(students.length, faculty.length);
  const combined = [];
  for (let i = 0; i < maxLen; i++) {
    if (i < students.length) combined.push(students[i]);
    if (i < faculty.length) combined.push(faculty[i]);
  }
  return combined;
};

const AchievementsSection = () => {
  const [filter, setFilter] = useState("all");
  const [yearFilter, setYearFilter] = useState("all");
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE_COUNT);
  const [popupImage, setPopupImage] = useState(null);

  const studentsAll = useMemo(
    () => normalizeItems(achievementsData.students, "student"),
    []
  );
  const facultyAll = useMemo(
    () => normalizeItems(achievementsData.faculty, "faculty"),
    []
  );

  const availableYears = useMemo(() => {
    const yearSet = new Set([
      ...BASE_YEARS,
      ...studentsAll.map((item) => item.year),
      ...facultyAll.map((item) => item.year),
    ]);
    return Array.from(yearSet).sort((a, b) => b.localeCompare(a));
  }, [studentsAll, facultyAll]);

  const yearSections = useMemo(() => {
    const targetYears =
      yearFilter === "all" ? availableYears : [yearFilter];

    return targetYears.map((year) => {
      const studentsFiltered = studentsAll.filter(
        (item) => item.year === year
      );
      const facultyFiltered = facultyAll.filter(
        (item) => item.year === year
      );

      let items = [];
      if (filter === "student") {
        items = studentsFiltered;
      } else if (filter === "faculty") {
        items = facultyFiltered;
      } else {
        items = interleaveItems(studentsFiltered, facultyFiltered);
      }

      return { year, items };
    });
  }, [availableYears, facultyAll, filter, studentsAll, yearFilter]);

  const totalMatchingCount = yearSections.reduce(
    (sum, section) => sum + section.items.length,
    0
  );

  let remaining = visibleCount;
  const visibleSections = yearSections.map((section) => {
    const sliced = remaining > 0 ? section.items.slice(0, remaining) : [];
    remaining = Math.max(0, remaining - section.items.length);
    return {
      ...section,
      visibleItems: sliced,
    };
  });

  const handleCategoryChange = (nextFilter) => {
    setFilter(nextFilter);
    setVisibleCount(INITIAL_VISIBLE_COUNT);
  };

  const handleYearChange = (nextYear) => {
    setYearFilter(nextYear);
    setVisibleCount(INITIAL_VISIBLE_COUNT);
  };

  const handleViewMore = () => {
    setVisibleCount((prevCount) => prevCount + 4);
  };

  const handleImageClick = (image) => {
    setPopupImage(image);
  };

  const closePopup = () => {
    setPopupImage(null);
  };

  return (
    <section
      id="achievements"
      className="relative py-20 overflow-hidden z-10"
      style={{ backgroundColor: "var(--section-bg)" }}
    >
      <div className="container mx-auto px-4 z-20 relative">
        {/* Section Title */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-extrabold text-gray-800 mb-4">
            Achievements
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-indigo-600 to-purple-600 mx-auto mb-4 rounded-full"></div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Celebrating excellence and innovation in our academic community
          </p>
        </div>

        {/* Year Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
          <button
            onClick={() => handleYearChange("all")}
            className={`inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
              yearFilter === "all"
                ? "bg-gray-900 text-white shadow-md"
                : "bg-white text-gray-700 border border-gray-300 hover:border-indigo-400 hover:text-indigo-600"
            }`}
          >
            <FontAwesomeIcon icon={faCalendarAlt} className="text-xs" />
            All Years
          </button>
          {availableYears.map((year) => (
            <button
              key={year}
              onClick={() => handleYearChange(year)}
              className={`inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                yearFilter === year
                  ? "bg-gray-900 text-white shadow-md"
                  : "bg-white text-gray-700 border border-gray-300 hover:border-indigo-400 hover:text-indigo-600"
              }`}
            >
              {year}
            </button>
          ))}
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          <button
            onClick={() => handleCategoryChange("all")}
            className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
              filter === "all"
                ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md hover:shadow-lg"
                : "bg-white text-gray-700 border border-gray-300 hover:border-indigo-400 hover:text-indigo-600"
            }`}
          >
            All
          </button>
          <button
            onClick={() => handleCategoryChange("student")}
            className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
              filter === "student"
                ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md hover:shadow-lg"
                : "bg-white text-gray-700 border border-gray-300 hover:border-indigo-400 hover:text-indigo-600"
            }`}
          >
            Student Achievements
          </button>
          <button
            onClick={() => handleCategoryChange("faculty")}
            className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
              filter === "faculty"
                ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md hover:shadow-lg"
                : "bg-white text-gray-700 border border-gray-300 hover:border-indigo-400 hover:text-indigo-600"
            }`}
          >
            Faculty Achievements
          </button>
        </div>

        {/* Year-wise Achievement Sections */}
        <div className="space-y-14">
          {visibleSections.map((section) => {
            const showEmptySection = section.items.length === 0;
            if (section.visibleItems.length === 0 && !showEmptySection) {
              return null;
            }

            return (
              <div key={section.year}>
                <div className="flex items-center justify-between border-b border-gray-200 pb-3 mb-6">
                  <div className="flex items-center gap-3">
                    <span className="inline-block w-2.5 h-7 rounded-full bg-gradient-to-b from-indigo-600 to-purple-600"></span>
                    <h3 className="text-2xl font-bold text-gray-800">
                      Academic Year {section.year}
                    </h3>
                  </div>
                  <span className="px-3.5 py-1 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-100">
                    {section.items.length}{" "}
                    {section.items.length === 1
                      ? "Achievement"
                      : "Achievements"}
                  </span>
                </div>

                {showEmptySection ? (
                  <div className="bg-white/80 border border-dashed border-gray-300 rounded-xl p-8 text-center text-gray-600">
                    <p className="font-medium text-gray-700">
                      No {filter === "all" ? "" : `${filter} `}achievements added for {section.year} yet.
                    </p>
                    <p className="text-sm text-gray-500 mt-1">
                      New student and faculty achievements for {section.year} will appear here once added.
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {section.visibleItems.map((achievement) => (
                      <motion.div
                        key={`${achievement.category}-${achievement.id}`}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3 }}
                        whileHover={{ y: -10, scale: 1.05 }}
                        className="relative bg-white rounded-xl shadow-md overflow-hidden cursor-pointer transition-all duration-100 hover:shadow-xl"
                        onClick={() => handleImageClick(achievement.image)}
                      >
                        {/* Year Badge */}
                        <div className="absolute top-4 left-4 z-20">
                          <span className="bg-white/90 backdrop-blur-sm text-gray-800 text-xs font-semibold px-3 py-1 rounded-full shadow-md">
                            {achievement.year}
                          </span>
                        </div>

                        {/* Achievement Type Badge */}
                        <div className="absolute top-4 right-4 z-20">
                          {achievement.category === "faculty" ? (
                            <span className="bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                              Faculty
                            </span>
                          ) : (
                            <span className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                              Student
                            </span>
                          )}
                        </div>

                        {/* Card Image */}
                        <div className="relative h-72">
                          <img
                            src={achievement.image}
                            alt={achievement.title}
                            className="w-full h-full object-cover"
                            loading="lazy"
                          />
                          <div className="absolute inset-0"></div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* View More Button */}
        {visibleCount < totalMatchingCount && (
          <div className="text-center mt-12 z-20 relative">
            <button
              onClick={handleViewMore}
              className="px-8 py-3 rounded-full bg-white text-indigo-600 border border-indigo-200 font-medium transition-all duration-300 hover:bg-indigo-500 hover:text-white hover:border-indigo-300 hover:-translate-y-1 hover:shadow-md"
            >
              View More
            </button>
          </div>
        )}
      </div>

      {/* Image Popup */}
      {popupImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
          onClick={closePopup}
        >
          <div
            className="relative bg-white rounded-2xl overflow-hidden shadow-2xl p-2 max-w-4xl max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={closePopup}
              className="absolute top-2 right-2 text-gray-600 text-2xl hover:text-gray-900 z-10 bg-white bg-opacity-80 rounded-full p-1"
            >
              <FontAwesomeIcon icon={faTimesCircle} />
            </button>
            <div
              className="flex items-center justify-center"
              style={{ minHeight: "40vh", maxHeight: "80vh" }}
            >
              <img
                src={popupImage}
                alt="Popup"
                className="max-w-full max-h-[75vh] w-auto h-auto object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default AchievementsSection;
