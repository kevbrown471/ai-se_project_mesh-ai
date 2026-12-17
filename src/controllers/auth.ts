import type { Request, Response } from 'express';

export const getCurrentUser = (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    data: {
      user: {
        id: '123',
        name: 'Test User',
        email: 'test@example.com'
      }
    },
    error: null
  });
};

import type { RequestHandler } from 'express';

export const registerUser: RequestHandler = (req, res) => {
  // In Part 1 this is only a stub — no real DB logic yet
  res.status(201).json({
    success: true,
    data: {
      user: {
        id: 'stub-user-id',
        email: req.body.email,
      },
    },
    error: null,
  });
};


export const loginUser: RequestHandler = (req, res) => {
  // Part 1 stub — no real authentication yet
  res.status(200).json({
    success: true,
    data: {
      user: {
        id: 'stub-user-id',
        email: req.body.email,
      },
    },
    error: null,
  });
};


