// This file configures the initialization of Sentry on the client.
// The added config here will be used whenever a users loads a page in their browser.
// https://docs.sentry.io/platforms/javascript/guides/nextjs/

import * as Sentry from "@sentry/nextjs";

Sentry.init({
  dsn: "https://ac940b0aca9bb8e45f75ec04f109249d@o1282380.ingest.us.sentry.io/4510388561313792",

  // Define how likely traces are sampled. Adjust this value in production, or use tracesSampler for greater control.
  tracesSampleRate: 1,

  // Sentry v11 replaced `sendDefaultPii` with `dataCollection`. Its defaults collect user info,
  // cookies, headers and request bodies, matching the previous `sendDefaultPii: true` behavior.
});

export const onRouterTransitionStart = Sentry.captureRouterTransitionStart;