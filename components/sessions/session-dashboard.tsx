"use client";

import { useState } from "react";
import { SessionCard } from "@/components/sessions/session-card";

const courses = ["CS 310", "CS 262", "MATH 125", "General session"];

const studySessions = [
  {
    id: "1",
    title: "Midterm Prep - Data Structures",
    course: "CS 310",
    type: "in-person" as const,
    host: "Student A",
    date: "2026-03-31",
    time: "14:00",
    location: "Fenwick Room 305",
    attendees: 3,
    maxAttendees: 15,
  },
  {
    id: "2",
    title: "Discrete Math Review",
    course: "MATH 125",
    type: "online" as const,
    host: "Student B",
    date: "2026-04-01",
    time: "18:30",
    location: "Zoom Link",
    attendees: 8,
    maxAttendees: 20,
  },
  {
    id: "3",
    title: "General Study Session",
    course: "General session",
    type: "in-person" as const,
    host: "Student C",
    date: "2026-04-02",
    time: "10:00",
    location: "Johnson Center",
    attendees: 5,
    maxAttendees: 12,
  },
];

export function SessionsDashboard() {
  const [selectedCourse, setSelectedCourse] = useState("");
  const [selectedType, setSelectedType] = useState("");
  const [selectedTime, setSelectedTime] = useState("");

  const filteredSessions = studySessions.filter((session) => {
    const matchesCourse =
      !selectedCourse || session.course.includes(selectedCourse);

    const matchesType =
      !selectedType || session.type === selectedType;

    let matchesTime = true;

    if (selectedTime) {
      const sessionHour = parseInt(session.time.split(":")[0], 10);

      if (
        selectedTime === "morning" &&
        (sessionHour < 6 || sessionHour >= 12)
      ) {
        matchesTime = false;
      } else if (
        selectedTime === "afternoon" &&
        (sessionHour < 12 || sessionHour >= 18)
      ) {
        matchesTime = false;
      } else if (
        selectedTime === "evening" &&
        (sessionHour < 18 || sessionHour >= 24)
      ) {
        matchesTime = false;
      }
    }

    return matchesCourse && matchesType && matchesTime;
  });
return (
  <div className="p-10 text-3xl font-bold text-red-500">
    SESSION DASHBOARD IS RENDERING
  </div>
);

}
