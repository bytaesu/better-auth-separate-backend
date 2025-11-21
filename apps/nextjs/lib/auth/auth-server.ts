import "server-only";
import { headers } from "next/headers";
import { createAuthClient } from "better-auth/client";
import {
  BETTER_AUTH_BASE_PATH,
  BETTER_AUTH_COOKIE_PREFIX,
  BETTER_AUTH_URL,
} from "./config";

/**
 * Better Auth client for Server-side
 */
export const authServerClient = createAuthClient({
  baseURL: BETTER_AUTH_URL,
  basePath: BETTER_AUTH_BASE_PATH,
  fetchOptions: {
    baseURL: BETTER_AUTH_URL + BETTER_AUTH_BASE_PATH,
    onRequest: async (context) => {
      const headersList = await headers();
      const cookie = headersList.get("Cookie");

      // Proxy auth-related cookies
      if (cookie) {
        const authCookies = cookie
          .split(";")
          .map((c) => c.trim())
          .filter(
            (c) =>
              c.startsWith(`${BETTER_AUTH_COOKIE_PREFIX}.`) ||
              c.startsWith(`__Secure-${BETTER_AUTH_COOKIE_PREFIX}.`),
          )
          .join("; ");

        if (authCookies) {
          context.headers.set("Cookie", authCookies);
        }
      }
    },
  },
});
