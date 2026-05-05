import { ProjectConfig } from "@/config";

/** API-relative paths or absolute URLs (e.g. demo Unsplash links). */
export function catalogImageSrc(imageUrl: string): string {
  const trimmed = imageUrl.trim();
  if (!trimmed) return "";
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    return trimmed;
  }
  return ProjectConfig.baseImageUrl + trimmed.replace(/^\//, "");
}
