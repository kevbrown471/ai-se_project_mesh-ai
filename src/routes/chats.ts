import { Router } from 'express';
import { createChat, listChats, getChat, updateChat, deleteChat, addMessage} from '../controllers/chats.js';

const router = Router();

// POST /chats — create a new chat
router.post('/', createChat);

// GET /chats — list all chats
router.get('/', listChats);

// GET /chats/:id — get a single chat
router.get('/:id', getChat);

// PATCH /chats/:id — update a chat
router.patch('/:id', updateChat);
  

// DELETE /chats/:id — delete a chat
router.delete('/:id', deleteChat);

// POST /chats/:id/messages — add a message to a chat
router.post('/:id/messages', addMessage);

export default router;