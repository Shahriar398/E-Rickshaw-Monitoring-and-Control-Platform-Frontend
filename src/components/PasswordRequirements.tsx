type PasswordRequirementsProps = {
  password: string;
  fullName: string;
};

export default function PasswordRequirements({
  password,
  fullName,
}: PasswordRequirementsProps) {
  const name = fullName.trim().toLowerCase();

  const requirements = [
    {
      label: "At least 8 characters",
      valid: Array.from(password).length >= 8,
    },
    {
      label: "One uppercase letter",
      valid: /[A-Z]/.test(password),
    },
    {
      label: "One lowercase letter",
      valid: /[a-z]/.test(password),
    },
    {
      label: "One number",
      valid: /[0-9]/.test(password),
    },
    {
      label: "One special character",
      valid: /[\p{P}\p{S}]/u.test(password),
    },
    {
      label: "Maximum 72 UTF-8 bytes",
      valid: new TextEncoder().encode(password).length <= 72,
    },
    {
      label: "Must not contain your full name",
      valid: Boolean(name) &&
        !password.toLowerCase().includes(name),
    },
  ];

  const completed = requirements.filter(
    (item) => item.valid
  ).length;

  const percentage = (completed / requirements.length) * 100;

  if (!password) return null;

  return (
    <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">

      <div className="flex justify-between items-center mb-3">
        <p className="text-sm font-semibold text-gray-700">
          Password requirements
        </p>

        <span
          role="status"
          className="text-sm font-medium text-emerald-700"
        >
          {completed}/{requirements.length} met
        </span>
      </div>

      <div className="h-2 w-full rounded-full bg-gray-200 overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-300 ${
            completed === requirements.length
              ? "bg-emerald-600"
              : completed >= 4
                ? "bg-amber-500"
                : "bg-red-500"
          }`}
          style={{ width: `${percentage}%` }}
        />
      </div>

      <ul className="mt-4 space-y-2">
        {requirements.map((item) => (
          <li
            key={item.label}
            className={`flex items-center gap-2 text-sm ${
              item.valid
                ? "text-emerald-700"
                : "text-gray-600"
            }`}
          >
            <span aria-hidden="true">
              {item.valid ? "✓" : "○"}
            </span>

            <span className="sr-only">
              {item.valid ? "Met: " : "Pending: "}
            </span>

            {item.label}
          </li>
        ))}
      </ul>

    </div>
  );
}