/** Joins class names and skips the empty ones. */
export function joinClasses(...classNames: (string | false | undefined)[]) {
  return classNames.filter(Boolean).join(" ");
}
