import {z} from "zod"


export const AdditionCommand = z.object({
    a: z.number().int(),
    b: z.number().int()
})


export type AdditionCommand = z.infer<typeof AdditionCommand>