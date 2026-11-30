const rawUrl = process.env.REACT_APP_API_URL || "http://localhost:3002";
export const API_BASE_URL = rawUrl.trim().replace(/\/+$/, "");
