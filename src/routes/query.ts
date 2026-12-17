import { Router } from 'express';
import  { createQuery } from '../controllers/query.js';

const router = Router();

router.post('/', createQuery);

export default router;