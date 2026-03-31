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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold text-foreground mb-2">
          Available Study Sessions
        </h1>
        <p className="text-muted-foreground">
          Find and join study sessions with your peers
        </p>
      </div>

      <div className="bg-white rounded-xl border border-border p-6 mb-8 shadow-sm">
        <div className="flex flex-col sm:flex-row gap-4">
          <select
            value={selectedCourse}
            onChange={(e) => setSelectedCourse(e.target.value)}
            className="flex-1 px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
          >
            <option value="">All Courses</option>
            {courses.map((course) => (
              <option key={course} value={course}>
                {course}
              </option>
            ))}
          </select>

          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="flex-1 px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
          >
            <option value="">All Types</option>
            <option value="in-person">In-Person</option>
            <option value="online">Online</option>
          </select>

          <select
            value={selectedTime}
            onChange={(e) => setSelectedTime(e.target.value)}
            className="flex-1 px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
          >
            <option value="">All Times</option>
            <option value="morning">Morning (6 AM - 12 PM)</option>
            <option value="afternoon">Afternoon (12 PM - 6 PM)</option>
            <option value="evening">Evening (6 PM - 12 AM)</option>
          </select>
        </div>

        {(selectedCourse || selectedType || selectedTime) && (
          <div className="flex gap-2 mt-4 pt-4 border-t border-border flex-wrap">
            <span className="text-sm text-muted-foreground">
              Active filters:
            </span>

            {selectedCourse && (
              <span className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full">
                {selectedCourse}
              </span>
            )}

            {selectedType && (
              <span className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full">
                {selectedType === "online" ? "Online" : "In-Person"}
              </span>
            )}

            {selectedTime && (
              <span className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full">
                {selectedTime === "morning"
                  ? "Morning (6 AM - 12 PM)"
                  : selectedTime === "afternoon"
                    ? "Afternoon (12 PM - 6 PM)"
                    : "Evening (6 PM - 12 AM)"}
              </span>
            )}

            <button
              onClick={() => {
                setSelectedCourse("");
                setSelectedType("");
                setSelectedTime("");
              }}
              className="text-sm text-muted-foreground hover:text-foreground underline"
            >
              Clear all
            </button>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredSessions.map((session) => (
          <SessionCard key={session.id} session={session} />
        ))}
      </div>

      {filteredSessions.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground mb-4">
            No study sessions found matching your criteria.
          </p>
          <button
            onClick={() => {
              setSelectedCourse("");
              setSelectedType("");
              setSelectedTime("");
            }}
            className="text-primary hover:underline"
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}
