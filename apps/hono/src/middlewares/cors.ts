import { SITE_URL } from "@/lib/constants";
import { cors } from "hono/cors";

export const corsMiddleware = cors({
  origin: [SITE_URL],
  allowMethods: ["POST", "GET", "OPTIONS"],
  exposeHeaders: ["Content-Length", "X-Retry-After"],
  credentials: true,
  maxAge: 10 * 60, // 10 min
});
