import { cors } from "hono/cors";
import { TRUSTED_ORIGINS } from "@/lib/constants";

export const corsMiddleware = cors({
  origin: TRUSTED_ORIGINS,
  allowMethods: ["POST", "GET", "OPTIONS"],
  exposeHeaders: ["Content-Length", "X-Retry-After"],
  credentials: true,
  maxAge: 10 * 60, // 10 min
});
