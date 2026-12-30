
import { z } from "zod";
function isAtLeast18(dateOfBirth: string): boolean {
  const [day, month, year] = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Dhaka",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(new Date()).split("/").map(Number);

  const [birthYear, birthMonth, birthDay] = dateOfBirth.split("-").map(Number);
  const birthdayPassed =
    month > birthMonth || (month === birthMonth && day >= birthDay);

  return year - birthYear - (birthdayPassed ? 0 : 1) >= 18;
}

const driverSchema = z.object({
  name: z.string().trim().min(1, "Enter a name.").max(50, "Use up to 50 characters."),
phone: z.string().trim().regex(
  /^01[3-9][0-9]{8}$/,
  "Enter a valid Bangladeshi mobile number. / সঠিক বাংলাদেশি মোবাইল নম্বর দিন।",
),
dateOfBirth: z.iso.date().refine(
  isAtLeast18,
  "Driver must be at least 18 years old. / চালকের বয়স অন্তত ১৮ বছর হতে হবে।",
),
  address: z.string().trim().min(1, "Enter an address.").max(105, "Use up to 105 characters."),
});

type DriverForm = z.infer<typeof driverSchema>;
type FieldErrors = Partial<Record<keyof DriverForm, string[]>>;

const fields = [
  { name: "name", label: "Name", bn: "নাম", type: "text", maxLength: 50 },
  { name: "phone", label: "Phone", bn: "ফোন", type: "tel", maxLength: 11 },
  { name: "dateOfBirth", label: "Date of birth", bn: "জন্মতারিখ", type: "date" },
  { name: "address", label: "Address", bn: "ঠিকানা", type: "text", maxLength: 105 },
] as const;

export { driverSchema, fields };
export type { DriverForm, FieldErrors };