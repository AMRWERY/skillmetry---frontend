export function isValidName(name: string): boolean {
  const length = name.trim().length;
  return length >= 2 && length <= 60;
}

/** Why a chosen photo cannot be used, or null when it can. */
export function avatarProblem(type: string, bytes: number): "type" | "size" | null {
  if (!["image/png", "image/jpeg", "image/webp"].includes(type)) return "type";
  return bytes > 10 * 1024 * 1024 ? "size" : null;
}
