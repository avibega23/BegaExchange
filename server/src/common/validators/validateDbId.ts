import z from "zod"

export const validateDbId = () => {
    return z.number()
    .int({message : "id must be an integer"})
    .min(1,{message : "id must be greater than or equal to 1"})
    .max(2147483647,{message : "id must be less than or equal to INT MAX LIMIT : 2147483647"})
}