import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Posts
  app.get(api.posts.list.path, async (req, res) => {
    const posts = await storage.getPosts();
    res.json(posts);
  });

  app.get(api.posts.get.path, async (req, res) => {
    const post = await storage.getPostBySlug(req.params.slug);
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }
    res.json(post);
  });

  // Contact
  app.post(api.messages.create.path, async (req, res) => {
    try {
      const input = api.messages.create.input.parse(req.body);
      const message = await storage.createMessage(input);
      res.status(201).json(message);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  // Seed Data
  const existingPosts = await storage.getPosts();
  if (existingPosts.length === 0) {
    await storage.createPost({
      title: "5 Simple Ways to Start Saving Today",
      slug: "5-simple-ways-to-start-saving",
      content: "<p>Saving money doesn't have to be complicated. Start small and watch your savings grow.</p><h2>1. Track Your Expenses</h2><p>Know where every penny goes.</p><h2>2. Set a Budget</h2><p>Give every dollar a job.</p><h2>3. Automate Savings</h2><p>Pay yourself first.</p><h2>4. Cut Unnecessary Subscriptions</h2><p>Do you really need 5 streaming services?</p><h2>5. Cook at Home</h2><p>Eating out adds up fast.</p>",
      excerpt: "Learn the basics of saving money with these 5 simple tips for beginners.",
      category: "Saving",
      imageUrl: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e",
      isPublished: true
    });
    await storage.createPost({
      title: "Understanding Budgeting 101",
      slug: "understanding-budgeting-101",
      content: "<p>A budget is just a plan for your money. It gives you freedom, not restriction.</p><h3>The 50/30/20 Rule</h3><p>50% Needs, 30% Wants, 20% Savings. This simple formula can change your life.</p>",
      excerpt: "Master the art of budgeting and take control of your financial future.",
      category: "Budgeting",
      imageUrl: "https://images.unsplash.com/photo-1554224155-9840635290aa",
      isPublished: true
    });
    await storage.createPost({
      title: "The Power of Compound Interest",
      slug: "power-of-compound-interest",
      content: "<p>Compound interest is the eighth wonder of the world. He who understands it, earns it; he who doesn't, pays it.</p><p>Start investing early to maximize the compounding effect.</p>",
      excerpt: "See how your money can grow over time with the magic of compound interest.",
      category: "Investing",
      imageUrl: "https://images.unsplash.com/photo-1611974765270-ca1258634369",
      isPublished: true
    });
    await storage.createPost({
      title: "Emergency Funds: Why You Need One",
      slug: "emergency-funds-why-you-need-one",
      content: "<p>Life is unpredictable. An emergency fund is your financial safety net.</p><p>Aim for 3-6 months of expenses.</p>",
      excerpt: "Protect yourself from unexpected financial shocks with a solid emergency fund.",
      category: "Saving",
      imageUrl: "https://images.unsplash.com/photo-1574607383476-f517b260d35b",
      isPublished: true
    });
    await storage.createPost({
      title: "Debt Payoff Strategies: Snowball vs. Avalanche",
      slug: "debt-payoff-strategies",
      content: "<p>Paying off debt is a crucial step to financial freedom.</p><h3>Debt Snowball</h3><p>Pay smallest debts first for psychological wins.</p><h3>Debt Avalanche</h3><p>Pay highest interest debts first for mathematical efficiency.</p>",
      excerpt: "Compare the two most popular methods for paying off debt and find what works for you.",
      category: "Debt",
      imageUrl: "https://images.unsplash.com/photo-1580519542036-c47de6196ba5",
      isPublished: true
    });
  }

  return httpServer;
}
