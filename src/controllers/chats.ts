import type { Request, Response } from 'express';

export const listChats = (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    data: { chats: [] },
    error: null
  });
};

export const getChat = (req: Request, res: Response) => {
  const { id } = req.params;

  res.status(200).json({
    success: true,
    data: { chat: { id } },
    error: null
  });
};

export const updateChat = (req: Request, res: Response) => {
  const { id } = req.params;

  res.status(200).json({
    success: true,
    data: { message: `Chat ${id} updated` },
    error: null
  });
};


export const createChat = (req: Request, res: Response) => {
  const { id } = req.body;

  res.status(201).json({
    success: true,
    data: { message: `Chat ${id} created` },
    error: null
  });
};

export const deleteChat = (req: Request, res: Response) => {
  const { id } = req.params;

  res.status(200).json({
    success: true,
    data: { message: `Chat ${id} deleted` },
    error: null
  });
};

export const addMessage = (req: Request, res: Response) => {
  const { id } = req.params;
  const { message } = req.body;

  res.status(201).json({
    success: true,
    data: { message: `Message added to chat ${id}: ${message}` },
    error: null
  });
};