import { Router } from 'express';
import { getCurrentUser, registerUser, loginUser } from '../controllers/auth.js';

const router = Router();

router.get('/me', getCurrentUser);
router.post('/register', registerUser);
router.post('/login', loginUser);


export default router;
