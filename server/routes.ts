import type { Express } from "express";
import { db } from "../db";
import { listings, users, categories, premiumPayments, type User } from "@db/schema";
import { eq } from "drizzle-orm";
import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";
import bcrypt from "bcryptjs";

declare global {
  namespace Express {
    interface User extends User {}
  }
}

export function registerRoutes(app: Express) {
  // Auth routes
  passport.use(
    new LocalStrategy(async (username, password, done) => {
      try {
        const user = await db.query.users.findFirst({
          where: eq(users.username, username),
        });
        if (!user) return done(null, false);
        const match = await bcrypt.compare(password, user.password);
        if (!match) return done(null, false);
        return done(null, user);
      } catch (err) {
        return done(err);
      }
    })
  );

  app.post("/api/login", passport.authenticate("local"), (req, res) => {
    res.json({ success: true });
  });

  // Listings routes
  app.get("/api/listings", async (req, res) => {
    const allListings = await db.query.listings.findMany({
      orderBy: (listings, { desc }) => [desc(listings.createdAt)],
      limit: 12,
    });
    res.json(allListings);
  });

  app.post("/api/listings", async (req, res) => {
    const newListing = await db.insert(listings).values(req.body).returning();
    res.json(newListing[0]);
  });

  // Categories routes
  app.get("/api/categories", async (req, res) => {
    const allCategories = await db.query.categories.findMany();
    res.json(allCategories);
  });

  // Premium payment routes
  app.post("/api/premium-payments", async (req, res) => {
    const payment = await db.insert(premiumPayments).values(req.body).returning();
    res.json(payment[0]);
  });

  // Admin routes
  app.get("/api/admin/payments", async (req, res) => {
    if (!req.user?.isAdmin) return res.status(403).json({ error: "Unauthorized" });
    const payments = await db.query.premiumPayments.findMany({
      orderBy: (premiumPayments, { desc }) => [desc(premiumPayments.createdAt)],
    });
    res.json(payments);
  });

  app.put("/api/admin/payments/:id", async (req, res) => {
    if (!req.user?.isAdmin) return res.status(403).json({ error: "Unauthorized" });
    const { id } = req.params;
    const { status } = req.body;
    const updated = await db
      .update(premiumPayments)
      .set({ status })
      .where(eq(premiumPayments.id, parseInt(id)))
      .returning();
    res.json(updated[0]);
  });
}
