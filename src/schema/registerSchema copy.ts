import { z } from "zod";
export const RegisterFormSchema = z.object({
  name: z
    .string()
    .nonempty({ message: "password is required" })
    .min(3, "name must  be at least 3 characters long"),
  email: z.email({
    message: "Enter a valid email address.",
  }),
  password: z
    .string()
    .nonempty({ message: "password is required" })
    .min(6, "password must  be at least 6 characters long"),
  rePassword: z
    .string()
    .nonempty({ message: "password is required" })
    .min(6, "password must  be at least 6 characters long"),
  phone: z
    .string()
    .nonempty({ message: "password is required" })
    .regex(/^(002|\+2)01[0-25][0-9]{8}$/, { message: "invalid phone number" }),
});
export type RegisterFormPayload = z.infer<typeof RegisterFormSchema>;
export const formState = {
  success: false,
  error: {},
  message: null,
};
export type formStateType = {
  success: boolean;
  error: {
    name?: string[];
    email?: string[];
    password?: string[];
    rePassword?: string[];
    phone?: string[];
  };
  message: string | null;
};
