/** Decorative chevron shared by navigation and expandable controls. */
export function DropdownChevron({ className = "" }: { className?: string }) {
  return <span aria-hidden="true" className={`dropdown-chevron ${className}`} />;
}
