import { z } from "zod";

import {
  nameRule,
  emailRule,
  passwordRule,
} from "./auth";

export const createUserSchema = z.object({
  name: nameRule,
  email: emailRule,
  password: passwordRule,
  role: z.enum(["OPERATOR", "VERIFIER"]),
});

export const updateUserSchema = createUserSchema.pick({
  name: true,
  email: true,
});

export type CreateUserValues =
  z.infer<typeof createUserSchema>;

export type UpdateUserValues =
  z.infer<typeof updateUserSchema>;