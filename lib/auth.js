import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { MongoClient } from "mongodb";

// connect to MongoDB
const client = new MongoClient(process.env.MONGODB_URI);
const db = client.db("bookhaven");

export const auth = betterAuth({
  database: mongodbAdapter(db, {
    client,
  }),

  // login with email and password
  emailAndPassword: {
    enabled: true,
    // after register, the user goes to the login page
    autoSignIn: false,
  },

  // login with google
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    },
  },
});
