import { Router } from 'express';

const router = Router();

// POST /chats — create a new chat
router.post('/', (req, res) => {
  res.status(201).json({
    success: true,
    data: { message: 'Chat created' },
    error: null
  });
});

// GET /chats — list all chats
router.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    data: { chats: [] },
    error: null
  });
});

// GET /chats/:id — get a single chat
router.get('/:id', (req, res) => {
  const { id } = req.params;

  res.status(200).json({
    success: true,
    data: { chat: { id } },
    error: null
  });
});

// PATCH /chats/:id — update a chat
router.patch('/:id', (req, res) => {
  const { id } = req.params;

  res.status(200).json({
    success: true,
    data: { message: `Chat ${id} updated` },
    error: null
  });
});

// DELETE /chats/:id — delete a chat
router.delete('/:id', (req, res) => {
  const { id } = req.params;

  res.status(200).json({
    success: true,
    data: { message: `Chat ${id} deleted` },
    error: null
  });
});

// POST /chats/:id/messages — add a message to a chat
router.post('/:id/messages', (req, res) => {
  const { id } = req.params;

  res.status(201).json({
    success: true,
    data: { message: `Message added to chat ${id}` },
    error: null
  });
});

export default router;