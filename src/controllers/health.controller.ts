import type { Request, RequestHandler, Response } from 'express';

export const getHealth: RequestHandler = (_req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    data: { status: 'ok' },
    error: null,
  });
};
