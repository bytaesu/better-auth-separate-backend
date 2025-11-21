import { betterAuth } from "better-auth";
import {
  BETTER_AUTH_BASE_PATH,
  BETTER_AUTH_SECRET,
  BETTER_AUTH_URL,
  TRUSTED_ORIGINS,
} from "./constants";

export const auth = betterAuth({
  appName: "Better Auth Demo",
  baseURL: BETTER_AUTH_URL,
  secret: BETTER_AUTH_SECRET,
  basePath: BETTER_AUTH_BASE_PATH,
  trustedOrigins: TRUSTED_ORIGINS,

  socialProviders: {
    github: {
      enabled: true,
      clientId: process.env.GITHUB_CLIENT_ID!,
      clientSecret: process.env.GITHUB_CLIENT_SECRET!,
    },
  },
});
