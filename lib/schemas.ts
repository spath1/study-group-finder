import z from "zod";

export const createSessionSchema = z.object({
    title: z.string().nonempty("Title is required"),
    course_id: z.string().nonempty("Course is required"),
    description: z.string().nonempty("Description is required"),
    date: z.iso.date(),
    time: z.iso.time(),
    type: z.enum(["in-person", "online"]),
    location: z.string().nonempty("Location is required"),
})
