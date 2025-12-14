import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { db } from "./db.server";
import { magicLink } from "better-auth/plugins";
import { sendEmail } from "./email.server";
import React from "react";
import LoginEmail from "emails/login";
import { href, redirect } from "react-router";

export const auth = betterAuth({
  database: drizzleAdapter(db, {
    provider: "sqlite", // alternativ "pg" oder "mysql"
  }),
  plugins: [
    magicLink({
      sendMagicLink: async ({ email, url }) => {
        const response = await sendEmail({
          to: email,
          subject: "Login Link",
          react: React.createElement(LoginEmail, { magicLink: url }),
        });

        if (response.status === "error") {
          throw new Error(response.error.message);
        }
      },
    }),
  ],
});

export const requireAnonymous = async (request: Request) => {
  const session = await auth.api.getSession({ headers: request.headers });

  if (session) {
    throw redirect(href("/"));
  }
};
