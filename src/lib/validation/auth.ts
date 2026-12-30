import { z } from "zod";

export const nameRule = z.string()
  .trim()
  .min(1, "Name is required")
  .max(100, "Maximum 100 characters");

export const emailRule = z.string()
  .trim()
  .pipe(
    z.email("Enter a valid email address")
      .max(150, "Maximum 150 characters")
  );

export const passwordRule = z.string()
  .refine(
    value => Array.from(value).length >= 8,
    "Password must have at least 8 characters"
  )
  .refine(
    value => new TextEncoder().encode(value).length <= 72,
    "Password cannot exceed 72 UTF-8 bytes"
  );

export const registerPasswordRule = passwordRule
  .regex(
    /[A-Z]/,
    "Password must contain at least one uppercase letter"
  )
  .regex(
    /[a-z]/,
    "Password must contain at least one lowercase letter"
  )
  .regex(
    /[0-9]/,
    "Password must contain at least one number"
  )
  .regex(
    /[\p{P}\p{S}]/u,
    "Password must contain at least one special character"
  );

export const loginSchema = z.object({
  email: emailRule,
  password: passwordRule,
});

export const registerSchema = loginSchema.extend({
  name: nameRule,

  password: registerPasswordRule,

  phone: z.string()
    .regex(
      /^01[3-9]\d{8}$/,
      "Enter a valid Bangladeshi phone number"
    ),

  address: z.string()
    .trim()
    .min(1, "Address is required")
    .max(250, "Maximum 250 characters"),

  identityDocumentReference: z.string()
    .trim()
    .min(1, "Document reference is required")
    .max(100, "Maximum 100 characters"),
})
.refine(
  data =>
    !data.name ||
    !data.password.toLowerCase().includes(
      data.name.toLowerCase()
    ),
  {
    message: "Password cannot contain your name",
    path: ["password"],
  }
);

export type LoginValues = z.infer<typeof loginSchema>;

export type RegisterValues = z.infer<typeof registerSchema>;