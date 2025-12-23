import { betterAuth } from "better-auth";
import {
  BETTER_AUTH_BASE_PATH,
  BETTER_AUTH_SECRET,
  BETTER_AUTH_URL,
} from "./constants";

export const auth = betterAuth({
  appName: "Better Auth Demo",
  baseURL: BETTER_AUTH_URL,
  secret: BETTER_AUTH_SECRET,
  basePath: BETTER_AUTH_BASE_PATH,
  trustedOrigins: [
    /*
      🟢 Should match localhost:3000
    */
    // "http://localhost:3000",        // Exact match
    // "http://localhost:*",           // Any port on localhost
    // "http://localhost:3???",        // Ports 3000-3999
    // "http://localhost:300?",        // Ports 3000-3009
    // "http://localhost:30*",         // Ports 30xx
    // "http://*:3000",                // Any host on port 3000
    // "http://*:*",                   // Any HTTP address
    // "http://**",                    // Any HTTP URL
    //
    // -------------------------------------------------------------------------
    //
    /*
      🔴 Should NOT match localhost:3000
    */
    // "https://localhost:3000",       // HTTPS instead of HTTP
    // "http://localhost:3001",        // Different port
    // "http://localhost:4???",        // Ports 4000-4999
    // "http://127.0.0.1:3000",        // IP instead of localhost
    // "http://localhost",             // No port specified
    // "http://localhost:3000/path",   // Has path (ignored for http/https)
  ],

  socialProviders: {
    github: {
      enabled: true,
      clientId: process.env.GITHUB_CLIENT_ID!,
      clientSecret: process.env.GITHUB_CLIENT_SECRET!,
    },
  },
});
