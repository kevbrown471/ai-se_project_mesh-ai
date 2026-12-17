import { Router } from 'express';

import authRoutes from './auth.js';
import chatRoutes from './chats.js';
import documentRoutes from './documents.js';
import queryRoutes from './query.js';

const router = Router();

// Mount each router under its prefix
router.use('/auth', authRoutes);
router.use('/chats', chatRoutes);
router.use('/documents', documentRoutes);
router.use('/query', queryRoutes);

export default router;