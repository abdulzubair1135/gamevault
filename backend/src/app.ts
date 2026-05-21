import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import path from 'path';

// Import Middleware
import { sanitizeInputs } from './middleware/security';

// Import Routes
import authRoutes from './routes/auth.routes';
import gameRoutes from './routes/game.routes';
import clickRoutes from './routes/click.routes';
import earningRoutes from './routes/earning.routes';
import adRoutes from './routes/ad.routes';
import blogRoutes from './routes/blog.routes';
import adminRoutes from './routes/admin.routes';

const app = express();
const PORT = process.env.PORT || 5000;

// Enable robust security headers
app.use(helmet());

// Cross Origin Resource Sharing configuration
app.use(cors({
  origin: '*', // Allows connections from anywhere (Next.js client)
  credentials: true
}));

// Express request parser
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Global XSS/SQLi sanitization middleware
app.use(sanitizeInputs);

// Brute Force protection / API Rate Limiter
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 150, // Limit each IP to 150 requests per windowMs
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: 'Too many requests from this IP, please try again after 15 minutes.' }
});
app.use('/api/', apiLimiter);

// Bind Route Controllers
app.use('/api/auth', authRoutes);
app.use('/api/games', gameRoutes);
app.use('/api/clicks', clickRoutes);
app.use('/api/earnings', earningRoutes);
app.use('/api/ads', adRoutes);
app.use('/api/blogs', blogRoutes);
app.use('/api/admin', adminRoutes);

// Healthy check route
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'healthy',
    timestamp: new Date(),
    uptime: process.uptime(),
    database: 'hybrid_sandbox_active'
  });
});

// Swagger Specification Endpoint (JSON descriptor)
app.get('/api/docs', (req, res) => {
  res.status(200).json({
    swagger: "2.0",
    info: {
      title: "GameVault Affiliate API Docs",
      description: "Secure enterprise-level endpoints for game discovery, click tracking, CTR, ads, and admin reports.",
      version: "1.0.0"
    },
    paths: {
      "/api/auth/login": { post: { summary: "Logs user into dashboard" } },
      "/api/auth/signup": { post: { summary: "Registers new gamer" } },
      "/api/games": { get: { summary: "Retrieves games index with robust query parameters" } },
      "/api/clicks/track": { post: { summary: "Traces redirections, geo locations, devices, and records UTM tags" } },
      "/api/earnings/overview": { get: { summary: "Dashboard timelines for ad and affiliate revenues" } }
    }
  });
});

// Listen
if (process.env.NODE_ENV !== 'test') {
  app.listen(PORT, () => {
    console.log(`=========================================`);
    console.log(`👾 GAMEVAULT BACKEND ACTIVE ON PORT ${PORT} 👾`);
    console.log(`🌐 HEALTHY ENDPOINT: http://localhost:${PORT}/health`);
    console.log(`=========================================`);
  });
}

export default app;
