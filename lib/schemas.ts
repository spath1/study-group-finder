import z from "zod";

export const createSessionSchema = z.object({
    title: z.string().nonempty("Title is required"),
    course_id: z.string().nonempty("Course is required"),
    description: z.string().nonempty("Description is required"),
    date: z.iso.date(),
    start_time: z.iso.time(),
    end_time: z.iso.time(),
    location: z.string().nonempty("Location is required"),
    max_capacity: z.coerce.number().int().positive("Capacity must be at least 1"),
}).refine((data) => data.end_time > data.start_time, {
    message: "End time must be after start time",
    path: ["end_time"],
})
