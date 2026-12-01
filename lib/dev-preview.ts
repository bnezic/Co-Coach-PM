// Explicitly opt in for local page editing; never enabled in production.
export function isDevPreview(): boolean {
  return process.env.NODE_ENV === "development" && process.env.COCOACH_DEV_PREVIEW === "1";
}
