/**
 * Base URL for backend API requests without a trailing slash.
 * Uses REACT_APP_API_URL when configured and falls back to localhost for local development.
 */
export const API_BASE_URL = (
  process.env.REACT_APP_API_URL || "http://localhost:5000"
).replace(/\/+$/, "");
