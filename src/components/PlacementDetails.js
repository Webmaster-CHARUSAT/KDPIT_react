import React from "react";

const placementData = [
  {
    year: "2026-27",
    interested: 122,
    offers: 60,
    students: 60,
    minimum: 2,
    average: 5.76,
    maximum: 9.09,
    companies: null,
    median: null,
  },
  {
    year: "2025-26",
    interested: 123,
    offers: 83,
    students: 83,
    minimum: 3,
    average: 5.1,
    maximum: 12,
    companies: null,
    median: null,
  },
  {
    year: "2024-25",
    interested: 120,
    offers: 88,
    students: 88,
    minimum: 1.92,
    average: 4.5,
    maximum: 11,
    companies: 57,
    median: null,
  },
  {
    year: "2023-24",
    interested: 93,
    offers: 93,
    students: 89,
    minimum: 1.92,
    average: 4,
    maximum: 12,
    companies: 83,
    median: null,
  },
  {
    year: "2022-23",
    interested: 99,
    offers: 85,
    students: 85,
    minimum: 0.96,
    average: 4.9,
    maximum: 10,
    companies: 65,
    median: null,
  },
  {
    year: "2021-22",
    interested: 70,
    offers: 70,
    students: 100,
    minimum: 1.44,
    average: 4.65,
    maximum: 18,
    companies: 34,
    median: null,
  },
  {
    year: "2020-21",
    interested: 57,
    offers: 57,
    students: 105,
    minimum: 1.2,
    average: 4.24,
    maximum: 14.5,
    companies: 27,
    median: null,
  },
  {
    year: "2019-20",
    interested: 51,
    offers: 51,
    students: 102,
    minimum: 2.4,
    average: 3.83,
    maximum: 7,
    companies: 36,
    median: null,
  },
];

const yearLabel = (year) => (year === "2026-27" ? `${year}*` : year);

const chartData = placementData.slice(0, 5).reverse();
const highestPackage = Math.max(...chartData.map((item) => item.maximum));

const formatNumber = (value) =>
  Number.isInteger(value)
    ? value
    : value.toFixed(2).replace(/0+$/, "").replace(/\.$/, "");

const PlacementDetails = () => (
  <section id="placement-details" className="bg-slate-50 py-20">
    <div className="container mx-auto px-6">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-extrabold text-gray-900 mb-3">
          Placement Details
        </h2>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          Placement performance and package details across the last eight academic
          years
        </p>
        <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mt-4 rounded-full" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
        {[
          ["123", "Interested Students", "2025-26"],
          ["83%", "Placement Offers", "2025-26"],
          ["5.1 LPA", "Average Package", "2025-26"],
          ["12 LPA", "Maximum Package", "2025-26"],
        ].map(([value, label, year]) => (
          <div
            key={label}
            className="bg-white rounded-2xl shadow-md p-6 text-center"
          >
            <div className="text-3xl font-bold text-indigo-600">{value}</div>
            <div className="text-gray-800 font-semibold mt-2">{label}</div>
            <div className="text-sm text-gray-500 mt-1">{year}</div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl shadow-md overflow-hidden mb-12">
        <div className="px-6 py-5 border-b border-gray-100">
          <h3 className="text-2xl font-bold text-gray-900">
            Year-wise Placement Summary
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[980px] text-sm text-left">
            <thead className="bg-indigo-50 text-indigo-900">
              <tr>
                <th className="px-5 py-4 font-semibold">Academic Year</th>
                <th className="px-5 py-4 font-semibold">Interested Students</th>
                <th className="px-5 py-4 font-semibold">Offers %</th>
                <th className="px-5 py-4 font-semibold">Students %</th>
                <th className="px-5 py-4 font-semibold">Minimum (LPA)</th>
                <th className="px-5 py-4 font-semibold">Average (LPA)</th>
                <th className="px-5 py-4 font-semibold">Maximum (LPA)</th>
                <th className="px-5 py-4 font-semibold">Companies</th>
              </tr>
            </thead>
            <tbody>
              {placementData.map((item, index) => (
                <tr
                  key={item.year}
                  className={index % 2 ? "bg-gray-50" : "bg-white"}
                >
                  <td className="px-5 py-4 font-semibold text-gray-900">
                    {yearLabel(item.year)}
                  </td>
                  <td className="px-5 py-4">{item.interested}</td>
                  <td className="px-5 py-4">{formatNumber(item.offers)}%</td>
                  <td className="px-5 py-4">{formatNumber(item.students)}%</td>
                  <td className="px-5 py-4">{formatNumber(item.minimum)}</td>
                  <td className="px-5 py-4">{formatNumber(item.average)}</td>
                  <td className="px-5 py-4">{formatNumber(item.maximum)}</td>
                  <td className="px-5 py-4">{item.companies ?? "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="px-6 py-4 text-sm text-gray-500 border-t border-gray-100">
          * 2026-27: data till date, as placement drives are still continuing.
        </p>
      </div>

      <div className="bg-white rounded-2xl shadow-md p-6 md:p-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-8">
          <div>
            <h3 className="text-2xl font-bold text-gray-900">
              Package Trend: Last Five Years
            </h3>
            <p className="text-gray-600 mt-1">Highest package in LPA</p>
          </div>
        </div>

        <div className="space-y-5">
          {chartData.map((item) => (
            <div
              key={item.year}
              className="grid grid-cols-[80px_1fr_70px] items-center gap-3"
            >
              <span className="text-sm font-semibold text-gray-700">
                {yearLabel(item.year)}
              </span>
              <div className="h-8 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-blue-600 to-purple-600"
                  style={{ width: `${(item.maximum / highestPackage) * 100}%` }}
                />
              </div>
              <span className="text-sm font-bold text-indigo-700 text-right">
                {formatNumber(item.maximum)} LPA
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default PlacementDetails;
