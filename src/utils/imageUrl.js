export function imageUrl(path) {
  if (!path) return "";
  const clean = path.replace(/^\/+/, "");
  return `${import.meta.env.BASE_URL}${clean}`;
}
