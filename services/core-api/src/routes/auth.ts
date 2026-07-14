import { Router } from 'express';
import { AuthController } from '../controllers/auth';
import { AuthService } from '../services/auth';
import { UserRepository } from '../repositories/user';

const router = Router();
const userRepo = new UserRepository();
const authService = new AuthService(userRepo);
const controller = new AuthController(authService);

router.post('/signup', controller.signup);
router.post('/login', controller.login);
router.post('/refresh', controller.refresh);

export { router as authRouter };
