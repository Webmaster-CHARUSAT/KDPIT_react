import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCalendarAlt,
  faClock,
  faMapMarkerAlt,
  faTimes,
  faChevronLeft,
  faChevronRight,
  faFilter,
} from "@fortawesome/free-solid-svg-icons";

const INITIAL_VISIBLE_COUNT = 12;

const sortNewestFirst = (items) =>
  [...items].sort((a, b) => {
    if (a.date && b.date) {
      const dateDiff = new Date(b.date) - new Date(a.date);
      if (dateDiff !== 0) return dateDiff;
    } else if (a.date || b.date) {
      return a.date ? -1 : 1;
    }
    return (b.id ?? 0) - (a.id ?? 0);
  });

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [activeFilter, setActiveFilter] = useState("all");
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE_COUNT);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const galleryImages = [
    {
      id: 1,
      src: "/images/gallery/expo.jpg",
      title: "Education Expo",
      category: "campus",
    },
    {
      id: 2,
      src: "/images/gallery/faculty.jpg",
      title: "Spoural",
      category: "events",
    },
    {
      id: 3,
      src: "/images/gallery/sports.jpg",
      title: "Boys Cricket Match",
      category: "sports",
    },
    {
      id: 4,
      src: "/images/gallery/paper.jpg",
      title: "Paper Presentation Conference",
      category: "events",
    },
    {
      id: 5,
      src: "/images/gallery/spoural.jpg",
      title: "Cultural Event",
      category: "cultural",
    },
    {
      id: 6,
      src: "/images/gallery/project.jpg",
      title: "Project Presentation",
      category: "academic",
    },
    {
      id: 7,
      src: "/images/gallery/hackathon.webp",
      title: "DoseHack Hackathon",
      category: "academic",
    },
    {
      id: 8,
      src: "/images/gallery/workshops.webp",
      title: "AWS Workshop",
      category: "workshops",
    },
    {
      id: 9,
      src: "/images/gallery/events/e1.webp",
      title: "React.js vs Next.js Tech Session",
      category: "workshops",
    },
    {
      id: 10,
      src: "/images/gallery/events/e2.webp",
      title: "React Boilerplate Hands-on Session",
      category: "workshops",
    },
    {
      id: 11,
      src: "/images/gallery/events/e3.webp",
      title: "Department Seminar & Faculty Interaction",
      category: "events",
    },
    {
      id: 12,
      src: "/images/gallery/events/e4.webp",
      title: "Robotics & Maze-Solving Competition",
      category: "events",
    },
    {
      id: 13,
      src: "/images/gallery/events/e5.webp",
      title: "Binary-Themed Atrium Celebration",
      category: "campus",
    },
    {
      id: 14,
      src: "/images/gallery/events/e6.webp",
      title: "IoT & Hardware Project Evaluation",
      category: "academic",
    },
    {
      id: 15,
      src: "/images/gallery/events/e7.webp",
      title: "Lab Project Mentoring & Review",
      category: "academic",
    },
    {
      id: 16,
      src: "/images/gallery/events/e8.webp",
      title: "Smart Hardware Prototype Demonstration",
      category: "academic",
    },
    {
      id: 17,
      src: "/images/gallery/events/e9.webp",
      title: "Department Session Group Photo",
      category: "campus",
    },
    {
      id: 18,
      src: "/images/gallery/events/e10.webp",
      title: "International Student Seminar Session",
      category: "events",
    },
    {
      id: 19,
      src: "/images/gallery/events/e11.webp",
      title: "Guest Seminar Group Photograph",
      category: "events",
    },
    {
      id: 20,
      src: "/images/gallery/events/e12.webp",
      title: "Terraform Infrastructure Automation Webinar",
      category: "workshops",
    },
    {
      id: 21,
      src: "/images/gallery/events/e13.webp",
      title: "Cloud Automation Hands-on Webinar",
      category: "workshops",
    },
    {
      id: 22,
      src: "/images/gallery/events/e14.webp",
      title: "Breaking Barriers as a Girl in Tech",
      category: "events",
    },
    {
      id: 23,
      src: "/images/gallery/events/e15.webp",
      title: "Campus to Cloud Engineering Alumni Talk",
      category: "events",
    },
    {
      id: 24,
      src: "/images/gallery/events/e16.webp",
      title: "Workshop on Industrial IoT (IIoT)",
      category: "workshops",
    },
    {
      id: 25,
      src: "/images/gallery/events/e17.webp",
      title: "ESP32 & Embedded Systems Lab Session",
      category: "workshops",
    },
    {
      id: 26,
      src: "/images/gallery/events/e18.webp",
      title: "Applied Deep Learning Workshop Lecture",
      category: "workshops",
    },
    {
      id: 27,
      src: "/images/gallery/events/e19.webp",
      title: "Applied Deep Learning in Healthcare Workshop",
      category: "workshops",
    },
    {
      id: 28,
      src: "/images/gallery/events/e20.webp",
      title: "Project Research & Planning Session",
      category: "academic",
    },
    {
      id: 29,
      src: "/images/gallery/events/e21.webp",
      title: "Resume Building & Career Readiness Talk",
      category: "academic",
    },
    {
      id: 30,
      src: "/images/gallery/events/e22.webp",
      title: "Coder's Arcade 3.0 Prize Distribution",
      category: "events",
    },
    {
      id: 31,
      src: "/images/gallery/events/e23.webp",
      title: "Solution Challenge 2026 Winners",
      category: "events",
    },
    {
      id: 32,
      src: "/images/gallery/events/e24.webp",
      title: "Academic & Career Guidance Lab Session",
      category: "academic",
    },
    {
      id: 33,
      src: "/images/gallery/events/e25.webp",
      title: "Expert Talk on Python Engineering",
      category: "events",
    },
    {
      id: 34,
      src: "/images/gallery/events/e26.webp",
      title: "Interactive Seminar with Live Q&A",
      category: "events",
    },
    {
      id: 35,
      src: "/images/gallery/events/e27.webp",
      title: "Student Seminar & Technical Session",
      category: "events",
    },
    {
      id: 36,
      src: "/images/gallery/events/e28.webp",
      title: "Eloquence Club Activity & Group Photo",
      category: "cultural",
    },
    {
      id: 37,
      src: "/images/gallery/events/e29.webp",
      title: "Group Discussion & Mock Interview Session",
      category: "academic",
    },
    {
      id: 38,
      src: "/images/gallery/events/e30.webp",
      title: "Classroom Interactive Technical Session",
      category: "academic",
    },
    {
      id: 39,
      src: "/images/gallery/events/e31.webp",
      title: "Seminar Hall Audience Engagement",
      category: "events",
    },
    {
      id: 40,
      src: "/images/gallery/events/e32.webp",
      title: "Hands-on Workshop on Model Context Protocol",
      category: "workshops",
    },
    {
      id: 41,
      src: "/images/gallery/events/e33.webp",
      title: "MCP Workshop Faculty & Student Group",
      category: "workshops",
    },
    {
      id: 42,
      src: "/images/gallery/events/e34.webp",
      title: "Networking & Simulation Hands-on Session",
      category: "workshops",
    },
    {
      id: 43,
      src: "/images/gallery/events/e35.webp",
      title: "Networking Lab Faculty Mentoring",
      category: "workshops",
    },
    {
      id: 44,
      src: "/images/gallery/events/e36.webp",
      title: "Auditorium Seminar Faculty & Students",
      category: "events",
    },
    {
      id: 45,
      src: "/images/gallery/events/e37.webp",
      title: "Expert Talk in Main Auditorium",
      category: "events",
    },
    {
      id: 46,
      src: "/images/gallery/events/e38.webp",
      title: "Department Seminar Group Photograph",
      category: "campus",
    },
    {
      id: 47,
      src: "/images/gallery/events/e39.webp",
      title: "Auditorium Technical Session Audience",
      category: "events",
    },
    {
      id: 48,
      src: "/images/gallery/events/e40.webp",
      title: "Technical Lab Hands-on Mentoring",
      category: "academic",
    },
    // { id: 9, src: '/images/gallery/gallery9.jpg', title: 'Award Ceremony', category: 'events' }
  ];

  const filters = [
    { key: "all", label: "All", icon: faFilter },
    { key: "campus", label: "Campus", icon: faMapMarkerAlt },
    { key: "events", label: "Events", icon: faCalendarAlt },
    { key: "academic", label: "Academic", icon: faClock },
    { key: "cultural", label: "Cultural", icon: faCalendarAlt },
    { key: "sports", label: "Sports", icon: faCalendarAlt },
    { key: "workshops", label: "Workshops", icon: faClock },
  ];

  const sortedGalleryImages = sortNewestFirst(galleryImages);

  const filteredImages =
    activeFilter === "all"
      ? sortedGalleryImages
      : sortedGalleryImages.filter((img) => img.category === activeFilter);

  const visibleImages = filteredImages.slice(0, visibleCount);

  const handleFilterChange = (filterKey) => {
    setActiveFilter(filterKey);
    setVisibleCount(INITIAL_VISIBLE_COUNT);
  };

  const handleImageClick = (image) => {
    setSelectedImage(image);
    setCurrentImageIndex(filteredImages.findIndex((img) => img.id === image.id));
  };

  const closeModal = () => {
    setSelectedImage(null);
  };

  const nextImage = () => {
    const nextIndex = (currentImageIndex + 1) % filteredImages.length;
    setCurrentImageIndex(nextIndex);
    setSelectedImage(filteredImages[nextIndex]);
  };

  const prevImage = () => {
    const prevIndex =
      (currentImageIndex - 1 + filteredImages.length) % filteredImages.length;
    setCurrentImageIndex(prevIndex);
    setSelectedImage(filteredImages[prevIndex]);
  };

  // const formatDate = (dateString) => {
  //   const options = { year: 'numeric', month: 'long', day: 'numeric' };
  //   return new Date(dateString).toLocaleDateString('en-US', options);
  // };

  return (
    <section
      id="gallery"
      className="py-14 md:py-20"
      style={{ backgroundColor: "#e1e1e1" }}
    >
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-10 md:mb-16">
          <motion.h2
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800 mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Gallery & Events
          </motion.h2>
          <motion.div
            className="w-24 h-1 bg-gradient-to-r from-indigo-600 to-purple-600 mx-auto mb-6 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: 96 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          />
          <motion.p
            className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Explore our vibrant campus life through memorable moments and
            exciting upcoming events
          </motion.p>
        </div>

        {/* Gallery Section */}
        <div className="mb-8 md:mb-20">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-8 md:mb-12 gap-4">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-800">
              Photo Gallery
            </h3>

            {/* Filter Buttons */}
            <div className="flex flex-wrap gap-2">
              {filters.map((filter) => (
                <button
                  key={filter.key}
                  onClick={() => handleFilterChange(filter.key)}
                  className={`px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-300 flex items-center gap-1.5 sm:gap-2 ${
                    activeFilter === filter.key
                      ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg transform scale-105"
                      : "bg-white text-gray-700 border border-gray-300 hover:border-indigo-400 hover:text-indigo-600 hover:shadow-md"
                  }`}
                >
                  <FontAwesomeIcon icon={filter.icon} className="w-3 h-3" />
                  {filter.label}
                </button>
              ))}
            </div>
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
            <AnimatePresence>
              {visibleImages.map((image) => (
                <motion.div
                  key={image.id}
                  layout
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.3 }}
                  className="relative group cursor-pointer overflow-hidden rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                  onClick={() => handleImageClick(image)}
                >
                  <div className="aspect-square">
                    <img
                      src={image.src}
                      alt={image.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4">
                      <h4 className="text-white font-semibold text-base sm:text-lg line-clamp-1">
                        {image.title}
                      </h4>
                      <p className="text-white/80 text-xs sm:text-sm capitalize">
                        {image.category}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* View More / Show Less Controls */}
          {filteredImages.length > INITIAL_VISIBLE_COUNT && (
            <div className="text-center mt-10 flex flex-wrap justify-center gap-3 sm:gap-4">
              {visibleCount < filteredImages.length && (
                <button
                  onClick={() => setVisibleCount((prev) => prev + 12)}
                  className="px-6 sm:px-8 py-2.5 sm:py-3 rounded-full bg-white text-indigo-600 border border-indigo-200 text-sm sm:text-base font-medium transition-all duration-300 hover:bg-indigo-500 hover:text-white hover:border-indigo-300 hover:-translate-y-1 hover:shadow-md"
                >
                  View More
                </button>
              )}
              {visibleCount > INITIAL_VISIBLE_COUNT && (
                <button
                  onClick={() => setVisibleCount(INITIAL_VISIBLE_COUNT)}
                  className="px-6 sm:px-8 py-2.5 sm:py-3 rounded-full bg-white text-gray-700 border border-gray-300 text-sm sm:text-base font-medium transition-all duration-300 hover:bg-gray-800 hover:text-white hover:border-gray-800 hover:-translate-y-1 hover:shadow-md"
                >
                  Show Less
                </button>
              )}
            </div>
          )}
        </div>

        {/* Upcoming Events Section */}
        {/* <div>
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-800 mb-4">
              Upcoming Events
            </h3>
            <p className="text-gray-600">
              Don't miss out on these exciting events and opportunities
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {upcomingEvents.map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="relative">
                  <img 
                    src={event.image} 
                    alt={event.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-lg p-2 text-center">
                    <div className="text-2xl font-bold text-indigo-600">
                      {formatDate(event.date).split(' ')[1].replace(',', '')}
                    </div>
                    <div className="text-sm text-gray-600">
                      {formatDate(event.date).split(' ')[0].substring(0, 3)}
                    </div>
                  </div>
                </div>
                
                <div className="p-6">
                  <h4 className="text-xl font-bold text-gray-800 mb-3">
                    {event.title}
                  </h4>
                  
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center text-gray-600">
                      <FontAwesomeIcon icon={faClock} className="w-4 h-4 mr-2 text-indigo-600" />
                      <span className="text-sm">{event.time}</span>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <FontAwesomeIcon icon={faMapMarkerAlt} className="w-4 h-4 mr-2 text-indigo-600" />
                      <span className="text-sm">{event.location}</span>
                    </div>
                  </div>
                  
                  <p className="text-gray-600 text-sm mb-6 leading-relaxed">
                    {event.description}
                  </p>
                  
                  <button className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 px-6 rounded-lg font-semibold transition-all duration-300 hover:shadow-lg hover:scale-105">
                    Register Now
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div> */}
      </div>

      {/* Image Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
            onClick={closeModal}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="relative w-full max-w-4xl max-h-[90vh] bg-white rounded-lg overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={closeModal}
                className="absolute top-3 right-3 sm:top-4 sm:right-4 z-10 bg-white/90 hover:bg-white text-gray-800 rounded-full p-2 transition-all duration-300"
              >
                <FontAwesomeIcon icon={faTimes} className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>

              {/* Navigation Buttons */}
              <button
                onClick={prevImage}
                className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-10 bg-white/90 hover:bg-white text-gray-800 rounded-full p-2 sm:p-3 transition-all duration-300"
              >
                <FontAwesomeIcon icon={faChevronLeft} className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>

              <button
                onClick={nextImage}
                className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-10 bg-white/90 hover:bg-white text-gray-800 rounded-full p-2 sm:p-3 transition-all duration-300"
              >
                <FontAwesomeIcon icon={faChevronRight} className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>

              {/* Image */}
              <img
                src={selectedImage.src}
                alt={selectedImage.title}
                className="w-full h-auto max-h-[60vh] object-contain"
              />

              {/* Image Info */}
              <div className="p-4 sm:p-6 bg-white/70">
                <h3 className="text-lg sm:text-2xl font-bold text-gray-800 mb-1 sm:mb-2">
                  {selectedImage.title}
                </h3>
                <p className="text-sm sm:text-base text-gray-600 capitalize">
                  Category: {selectedImage.category}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Gallery;
