/**
 * Returns a same-origin path that is safe to navigate to after sign-in.
 * Anything that is not a plain local path falls back to the account page.
 */
export const DEFAULT_SIGNED_IN_PATH = "/account";

export function safeRedirectPath(value: unknown): string {
  if (
    typeof value !== "string" ||
    !value.startsWith("/") ||
    value.startsWith("//") ||
    /[\\\u0000-\u001f\u007f]/.test(value)
  ) {
    return DEFAULT_SIGNED_IN_PATH;
  }
  const origin = "https://app.invalid";
  try {
    const target = new URL(value, origin);
    if (target.origin !== origin || target.pathname.startsWith("//")) return DEFAULT_SIGNED_IN_PATH;
    if (target.pathname === "/auth" || target.pathname === "/reset-password") return DEFAULT_SIGNED_IN_PATH;
    return target.pathname + target.search + target.hash;
  } catch {
    return DEFAULT_SIGNED_IN_PATH;
  }
}
