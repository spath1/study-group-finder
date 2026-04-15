"use client";

import { useActionState } from "react";
import { createSession, CreateSessionState } from "@/app/actions";

const initialState: CreateSessionState = {
  inputs: {
    title: "",
    course_id: "",
    description: "",
    date: "",
    start_time: "",
    end_time: "",
    location: "",
    max_capacity: 6,
  },
  errors: {} as Record<string, string>,
}

type CourseOption = {
  id: string;
  course_code: string;
};

export function CreateSessionForm(props: { courses: CourseOption[] }) {
  const [state, formAction] = useActionState(createSession, initialState);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      <div className="bg-white rounded-xl border border-border p-8 shadow-sm">
        {/* might want to remove noValidate eventually but makes it easier to see the custom err messages */}
        <form action={formAction} className="space-y-6" noValidate>
          {state.errors?.form && (
            <p className="text-red-500 text-sm">{state.errors.form}</p>
          )}

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Session Title
            </label>
            <input
              id="title"
              name="title"
              type="text"
              defaultValue={state.inputs?.title}
              placeholder="e.g., Midterm Prep - Data Structures"
              className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
              required
            />
            <p className="text-red-500 text-sm mt-1">{state.errors?.title}</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Course
            </label>
            <select
              key={state.inputs?.course_id}
              id="course_id"
              name="course_id"
              defaultValue={state.inputs?.course_id}
              className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
            >
              <option value="">Select a course</option>
              {props.courses.map(course => (
                <option key={course.id} value={course.id}>{course.course_code}</option>
              ))}
            </select>
            <p className="text-red-500 text-sm mt-1">{state.errors?.course_id}</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Description
            </label>
            <textarea
              name="description"
              defaultValue={state.inputs?.description}
              placeholder="What will you cover in this session?"
              rows={4}
              className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
            />
            <p className="text-red-500 text-sm mt-1">{state.errors?.description}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Date
              </label>
              <input
                name="date"
                type="date"
                defaultValue={state.inputs?.date}
                className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
                required
              />
              <p className="text-red-500 text-sm mt-1">{state.errors?.date}</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Start Time
              </label>
              <input
                name="start_time"
                type="time"
                defaultValue={state.inputs?.start_time}
                className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
                required
              />
              <p className="text-red-500 text-sm mt-1">{state.errors?.start_time}</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                End Time
              </label>
              <input
                name="end_time"
                type="time"
                defaultValue={state.inputs?.end_time}
                className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
                required
              />
              <p className="text-red-500 text-sm mt-1">{state.errors?.end_time}</p>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Location
            </label>
            <input
              id="location"
              name="location"
              type="text"
              defaultValue={state.inputs?.location}
              placeholder="e.g., Fenwick Library Room 305"
              className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
              required
            />
            <p className="text-red-500 text-sm mt-1">{state.errors?.location}</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Maximum Attendees
            </label>
            <input
              id="max_capacity"
              name="max_capacity"
              type="number"
              min="1"
              defaultValue={state.inputs?.max_capacity}
              className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
              required
            />
            <p className="text-red-500 text-sm mt-1">{state.errors?.max_capacity}</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Study Notes
            </label>
            <input
              id="study_notes"
              name="study_notes"
              type="file"
              multiple
              accept=".txt,.md,.pdf,text/plain,text/markdown,application/pdf"
              className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
            <p className="text-muted-foreground text-sm mt-1">
              Upload optional TXT, Markdown, or PDF files up to 2 MB each.
            </p>
          </div>

          <div className="flex gap-4 pt-6 border-t border-border">
            <button
              type="submit"
              className="flex-1 px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors shadow-md"
            >
              Create Session
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
