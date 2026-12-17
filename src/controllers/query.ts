import type { Request, Response } from 'express';

export const createQuery = (req: Request, res: Response) => {
  const { question } = req.body;

  res.status(200).json({
    success: true,
    data: { answer: "Stub answer" },
    error: null
  });
};

