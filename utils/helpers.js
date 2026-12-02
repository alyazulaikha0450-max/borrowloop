// Shared helper functions for BorrowLoop

export function formatDate(timestamp) {
  if (!timestamp) return "";
  const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function formatAvailability(start, end) {
  return `${formatDate(start)} – ${formatDate(end)}`;
}
