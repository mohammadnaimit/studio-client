export const apiUrl = (
  process.env.NEXT_PUBLIC_API_URL ?? "https://studiospace-server-sandy.vercel.app"
).replace(/\/$/, "");
