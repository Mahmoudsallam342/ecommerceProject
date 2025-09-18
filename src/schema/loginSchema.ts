import { z } from "zod";
export const LoginFormSchema = z.object({
  email: z.email({
    message: "Enter a valid email address.",
  }),
  password: z
    .string()
    .nonempty({ message: "password is required" })
    .min(6, "password must  be at least 6 characters long"),
});
export type LoginFormPayload = z.infer<typeof LoginFormSchema>;
