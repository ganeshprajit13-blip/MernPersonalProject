import z from "zod";

export const passwordschema=z.object({
    password:z.coerce.number().min(4,"Password must contain atleast 4 characters")
})