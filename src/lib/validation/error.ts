export type FieldErrors = Record<string, string>;

export function getFieldErrors(
  issues: readonly {
    path: readonly PropertyKey[];
    message: string;
  }[]
): FieldErrors {
  const errors: FieldErrors = {};

  for (const issue of issues) {
    const field = String(issue.path[0] ?? "_form");

    if (!errors[field]) {
      errors[field] = issue.message;
    }
  }

  return errors;
}