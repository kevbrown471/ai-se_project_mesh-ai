import type { Request, Response } from 'express';

export const createDocument = (req: Request, res: Response) => {
  const id = Date.now(); 
  const { name } = req.body;

  res.status(201).json({
    success: true,
    data: { document: { id, name } },
    error: null
  });
};

export const listDocuments = (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    data: { documents: [] },
    error: null
  });
};

export const getDocument = (req: Request, res: Response) => {
  const { id } = req.params;

  res.status(200).json({
    success: true,
    data: { document: { id } },
    error: null
  });
};

export const deleteDocument = (req: Request, res: Response) => {

  res.status(204).json({
    success: true,
    data: null,
    error: null
  });
};

export const ingestDocument = (req: Request, res: Response) => {

  res.status(200).json({
    success: true,
    data: { status: "ingested" },
    error: null
  });
};

export const updateDocument = (req: Request, res: Response): void => {
  const { id } = req.params;
  const { name } = req.body;

  res.status(200).json({
    success: true,
    data: { document: { id, name } },
    error: null
  });
};