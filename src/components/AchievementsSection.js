import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTimesCircle } from "@fortawesome/free-solid-svg-icons";

import achievementsData from "../data/achievements.json";

const DEFAULT_YEAR = "2024-25";
const INITIAL_VISIBLE_COUNT = 8;

const normalizeItems = (items = [], category) =>
  items.map((item, index) => ({
    ...item,
    category,
    year: item.year || DEFAULT_YEAR,
    _order: index,
  }));

const sortNewestFirst = (items) =>
  [...items].sort((a, b) => {
    if (a.date && b.date) {
      const dateDiff = new Date(b.date) - new Date(a.date);
      if (dateDiff !== 0) return dateDiff;
    } else if (a.date || b.date) {
      return a.date ? -1 : 1;
    }
    return a._order - b._order;
  });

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
      ...studentsAll.map((item) => item.year),
      ...facultyAll.map((item) => item.year),
    ]);
    return Array.from(yearSet).sort((a, b) =>
      b.localeCompare(a, undefined, { numeric: true })
    );
  }, [studentsAll, facultyAll]);

  const filteredAchievements = useMemo(() => {
    return availableYears.flatMap((year) => {
      const studentsFiltered = sortNewestFirst(
        studentsAll.filter((item) => item.year === year)
      );
      const facultyFiltered = sortNewestFirst(
        facultyAll.filter((item) => item.year === year)
      );

      if (filter === "student") {
        return studentsFiltered;
      }
      if (filter === "faculty") {
        return facultyFiltered;
      }
      return interleaveItems(studentsFiltered, facultyFiltered);
    });
  }, [availableYears, facultyAll, filter, studentsAll]);

  const visibleAchievements = filteredAchievements.slice(0, visibleCount);

  const handleCategoryChange = (nextFilter) => {
    setFilter(nextFilter);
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
      className="relative py-14 md:py-20 overflow-hidden z-10"
      style={{ backgroundColor: "var(--section-bg)" }}
    >
      <div className="container mx-auto px-4 z-20 relative">
        {/* Section Title */}
        <div className="text-center mb-10 md:mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-800 mb-4">
            Achievements
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-indigo-600 to-purple-600 mx-auto mb-4 rounded-full"></div>
          <p className="text-gray-600 text-sm sm:text-base max-w-2xl mx-auto">
            Celebrating excellence and innovation in our academic community
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8 md:mb-10">
          <button
            onClick={() => handleCategoryChange("all")}
            className={`px-4 sm:px-6 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-300 ${
              filter === "all"
                ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md hover:shadow-lg"
                : "bg-white text-gray-700 border border-gray-300 hover:border-indigo-400 hover:text-indigo-600"
            }`}
          >
            All
          </button>
          <button
            onClick={() => handleCategoryChange("student")}
            className={`px-4 sm:px-6 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-300 ${
              filter === "student"
                ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md hover:shadow-lg"
                : "bg-white text-gray-700 border border-gray-300 hover:border-indigo-400 hover:text-indigo-600"
            }`}
          >
            Student Achievements
          </button>
          <button
            onClick={() => handleCategoryChange("faculty")}
            className={`px-4 sm:px-6 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-300 ${
              filter === "faculty"
                ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md hover:shadow-lg"
                : "bg-white text-gray-700 border border-gray-300 hover:border-indigo-400 hover:text-indigo-600"
            }`}
          >
            Faculty Achievements
          </button>
        </div>

        {/* Achievements Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {visibleAchievements.map((achievement) => (
            <motion.div
              key={`${achievement.category}-${achievement.id}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              whileHover={{ y: -6, scale: 1.02 }}
              className="relative bg-white rounded-xl shadow-md overflow-hidden cursor-pointer transition-all duration-150 hover:shadow-xl p-3 flex flex-col"
              onClick={() => handleImageClick(achievement.image)}
            >
              {/* Card Top Badges */}
              <div className="flex items-center justify-between gap-2 mb-2.5">
                {/* Year Badge (Top Left) */}
                <span className="bg-gray-100 text-gray-800 text-xs font-semibold px-3 py-1 rounded-full border border-gray-200">
                  {achievement.year}
                </span>

                {/* Achievement Type Badge (Top Right) */}
                {achievement.category === "faculty" ? (
                  <span className="bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                    Faculty
                  </span>
                ) : (
                  <span className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                    Student
                  </span>
                )}
              </div>

              {/* Card Image */}
              <div className="relative w-full aspect-[4/5] bg-gray-50 rounded-lg overflow-hidden flex items-center justify-center p-1">
                <img
                  src={achievement.image}
                  alt={achievement.title}
                  className="w-full h-full object-contain"
                  loading="lazy"
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* View More Button */}
        {visibleCount < filteredAchievements.length && (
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          onClick={closePopup}
        >
          <div
            className="relative bg-white rounded-2xl overflow-hidden shadow-2xl p-2 w-full max-w-4xl max-h-[90vh]"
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
