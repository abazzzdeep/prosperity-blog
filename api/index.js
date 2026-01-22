// This file adapts the Express app to work with Vercel's serverless functions
import express from 'express';

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Import your routes here
// For now, a simple health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'API is running' });
});

// Export the Express app as a Vercel serverless function
export default app;
