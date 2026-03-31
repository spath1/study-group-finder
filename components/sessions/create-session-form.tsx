"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export function CreateSessionForm() {
  const [title, setTitle] = useState("");
  const [course, setCourse] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [type, setType] = useState("in-person");
  const [location, setLocation] = useState("");

const handleSubmit = (e: React.FormEvent) => {
  e.preventDefault();

  const newSession = {
    id: Date.now().toString(),
    title,
    course,
    description,
    date,
    time,
    type,
    location,
    host: "Carmela",
    attendees: 1,
    maxAttendees: 15,
  };

  const existingSessions = JSON.parse(
    localStorage.getItem("studySessions") || "[]"
  );

  localStorage.setItem(
    "studySessions",
    JSON.stringify([...existingSessions, newSession])
  );

  router.push("/sessions");
};

const handleCancel = () => {
  router.push("/sessions");
};

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-semibold mb-6">Create Study Session</h1>

      <form onSubmit={handleSubmit} className="space-y-6">
        
        {/* Title */}
        <div>
          <label className="block text-sm font-medium mb-2">Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full border border-border rounded-lg px-4 py-2"
            placeholder="Session title"
            required
          />
        </div>

        {/* Course */}
        <div>
          <label className="block text-sm font-medium mb-2">Course</label>
          <input
            type="text"
            value={course}
            onChange={(e) => setCourse(e.target.value)}
            className="w-full border border-border rounded-lg px-4 py-2"
            placeholder="CS 310"
            required
          />
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium mb-2">Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full border border-border rounded-lg px-4 py-2"
            rows={4}
            placeholder="What will you cover?"
          />
        </div>

        {/* Date + Time */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-2">Date</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full border border-border rounded-lg px-4 py-2"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Time</label>
            <input
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="w-full border border-border rounded-lg px-4 py-2"
              required
            />
          </div>
        </div>

        {/* Type */}
        <div>
          <label className="block text-sm font-medium mb-2">Session Type</label>
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="w-full border border-border rounded-lg px-4 py-2"
          >
            <option value="in-person">In-Person</option>
            <option value="online">Online</option>
          </select>
        </div>

        {/* Location */}
        <div>
          <label className="block text-sm font-medium mb-2">
            {type === "in-person" ? "Location" : "Meeting Link"}
          </label>
          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="w-full border border-border rounded-lg px-4 py-2"
            placeholder={
              type === "in-person"
                ? "Library Room 305"
                : "Zoom link"
            }
          />
        </div>

        {/* Buttons */}
        <div className="flex gap-4 pt-4">
          <button
            type="submit"
            className="flex-1 bg-primary text-primary-foreground py-2 rounded-lg"
          >
            Create Session
          </button>

          <button
            type="button"
            onClick={() => alert("Cancelled")}
            className="flex-1 border border-border py-2 rounded-lg"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
