export const API_ENDPOINT = (
  process.env.API_ENDPOINT ?? "http://localhost:8080"
).replace(/\/+$/, "");

export const API_PREFIX = (process.env.API_PREFIX ?? "/api/v1").replace(
  /\/+$/,
  "",
);
