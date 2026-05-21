import { Request, Response, NextFunction } from 'express';

// Standard sanitizer scanning objects for injection tags
const sanitize = (data: any): any => {
  if (typeof data === 'string') {
    // Strip common script tags and basic malicious payloads
    return data
      .replace(/<script[^>]*>([\s\S]*?)<\/script>/gi, '')
      .replace(/on\w+="[^"]*"/gi, '')
      .replace(/javascript:/gi, '');
  } else if (Array.isArray(data)) {
    return data.map(item => sanitize(item));
  } else if (typeof data === 'object' && data !== null) {
    const clean: any = {};
    for (const key in data) {
      clean[key] = sanitize(data[key]);
    }
    return clean;
  }
  return data;
};

export const sanitizeInputs = (req: Request, res: Response, next: NextFunction) => {
  if (req.body) req.body = sanitize(req.body);
  if (req.query) req.query = sanitize(req.query);
  if (req.params) req.params = sanitize(req.params);
  next();
};
