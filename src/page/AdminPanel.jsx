import React, { useEffect } from "react";
import {
  BookOpenIcon,
  QuestionMarkCircleIcon,
  ChartBarIcon,
  UserGroupIcon,
} from "@heroicons/react/24/outline";
import { useDispatch, useSelector } from "react-redux";
import { getStatisticsData } from "../api/api";

// 🔥 BASE CARD – MODERN, CLEAN, ENTERPRISE STYLE
const Card = ({ children }) => (
  <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-200">
    {children}
  </div>
);

// 🔥 BOLD DATA BOX
const StatCard = ({ title, value, icon: Icon }) => (
  <Card>
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm text-gray-500 uppercase tracking-wider font-semibold">
          {title}
        </p>
        <p className="text-3xl font-bold text-gray-900 mt-2">{value}</p>
      </div>
      <div className="p-3 bg-gray-100 rounded-lg">
        <Icon className="w-6 h-6 text-gray-900" />
      </div>
    </div>
  </Card>
);

// 🔥 MODERN PROGRESS BAR
const ProgressBar = ({ percentage }) => (
  <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
    <div
      className="h-full bg-black transition-all duration-500"
      style={{ width: `${percentage}%` }}
    ></div>
  </div>
);

// 🔥 COURSE PROGRESS ITEM
const CourseProgress = ({ course, students, passed }) => {
  const percentage = Math.round((passed / students) * 100);

  return (
    <Card>
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-lg font-bold text-gray-900">{course}</h3>
          <p className="text-sm text-gray-500 mt-1">
            {passed} / {students} students passed
          </p>
        </div>
        <span className="font-bold text-gray-900">{percentage}%</span>
      </div>

      <ProgressBar percentage={percentage} />
    </Card>
  );
};

// 🔥 CIRCLE PROGRESS — CLEAN, MINIMAL, TECHY
const CircularProgress = ({ percentage, title }) => (
  <Card>
    <div className="flex flex-col items-center">
      <div className="relative w-24 h-24">
        <svg className="w-full h-full -rotate-90">
          <circle
            className="text-gray-200"
            strokeWidth="8"
            stroke="currentColor"
            fill="transparent"
            r="36"
            cx="48"
            cy="48"
          />
          <circle
            className="text-black"
            strokeWidth="8"
            strokeDasharray={226}
            strokeDashoffset={226 - (percentage * 226) / 100}
            strokeLinecap="round"
            stroke="currentColor"
            fill="transparent"
            r="36"
            cx="48"
            cy="48"
            className="transition-all duration-700"
          />
        </svg>
        <span className="absolute inset-0 flex items-center justify-center text-xl font-semibold">
          {percentage}%
        </span>
      </div>

      <p className="text-sm font-medium text-gray-600 mt-3">{title}</p>
    </div>
  </Card>
);

export default function AdminPanel() {
  const statistics = useSelector(
    (state) => state?.statistics?.statisticsData
  );

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getStatisticsData());
  }, [dispatch]);

  const stats = [
    {
      title: "Active Courses",
      value: statistics?.data?.countActiveSections ?? 0,
      icon: BookOpenIcon,
    },
    {
      title: "Questions",
      value: statistics?.data?.totalQuestions ?? 0,
      icon: QuestionMarkCircleIcon,
    },
    {
      title: "Completion",
      value: statistics?.data?.completionRate + "%" ?? "0%",
      icon: ChartBarIcon,
    },
    {
      title: "Active Students",
      value: statistics?.data?.activeStudents ?? 0,
      icon: UserGroupIcon,
    },
  ];

  const courses = [
    { course: "Mathematics", students: 120, passed: 89 },
    { course: "Biology", students: 95, passed: 72 },
    { course: "Physics", students: 78, passed: 65 },
    { course: "Chemistry", students: 110, passed: 82 },
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      {/* HEADER */}
      <div className="mb-10">
        <h1 className="text-4xl font-bold text-gray-900 tracking-tight">
          Dashboard
        </h1>
        <p className="text-gray-600 mt-2">
          Overview of your platform’s performance.
        </p>
      </div>

      {/* STATISTICS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {stats.map((stat, i) => (
          <StatCard key={i} {...stat} />
        ))}
      </div>

      {/* MAIN GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* LEFT SIDE */}
        <div className="lg:col-span-2 space-y-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            Course Performance
          </h2>

          {courses.map((course, i) => (
            <CourseProgress key={i} {...course} />
          ))}
        </div>

        {/* RIGHT SIDE */}
        <div className="space-y-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            Analytics
          </h2>

          <CircularProgress percentage={85} title="Overall Success" />
          <CircularProgress percentage={92} title="Satisfaction" />
          <CircularProgress percentage={76} title="Completion" />
        </div>
      </div>
    </div>
  );
}
