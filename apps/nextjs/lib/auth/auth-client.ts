import { createAuthClient } from "better-auth/react";
import { BETTER_AUTH_BASE_PATH, BETTER_AUTH_URL } from "./config";

/**
 * Better Auth client for React (Client-side)
 */
export const authClient = createAuthClient({
  baseURL: BETTER_AUTH_URL,
  basePath: BETTER_AUTH_BASE_PATH,
  fetchOptions: {
    baseURL: BETTER_AUTH_URL + BETTER_AUTH_BASE_PATH,
  },
});
