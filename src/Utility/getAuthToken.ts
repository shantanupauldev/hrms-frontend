export default function getAuthToken(cookieHeader: string | null) {
  if (!cookieHeader) return null;
  const match = cookieHeader
    .split("; ")
    .find((c) => c.startsWith("auth_token="));
  return match ? match.slice("auth_token=".length) : null;
}
