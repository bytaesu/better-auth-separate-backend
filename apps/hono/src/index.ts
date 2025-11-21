import { Hono } from "hono";
import { corsMiddleware } from "./middlewares/cors";
import { secureHeadersMiddleware } from "./middlewares/secure-headers";
import { BETTER_AUTH_BASE_PATH } from "./lib/constants";
import authRoute from "./routes/auth";

const app = new Hono();

/*
  Middlewares
*/
app.use("/*", corsMiddleware);
app.use("/*", secureHeadersMiddleware);

/*
  Routes
*/
app.route(BETTER_AUTH_BASE_PATH, authRoute);

export default app;
