import { Request, Response, NextFunction } from 'express';
import { AuthService } from '../services/auth';
import { signupSchema, loginSchema, refreshSchema } from '@legal-sahayam/shared';

export class AuthController {
  constructor(private authService: AuthService) {}

  signup = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const input = signupSchema.parse(req.body);
      const result = await this.authService.signup(input);
      res.status(201).json(result);
    } catch (err) {
      next(err);
    }
  };

  login = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const input = loginSchema.parse(req.body);
      const result = await this.authService.login(input.email, input.password);
      res.json(result);
    } catch (err) {
      next(err);
    }
  };

  refresh = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const input = refreshSchema.parse(req.body);
      const tokens = await this.authService.refreshToken(input.refresh_token);
      res.json(tokens);
    } catch (err) {
      next(err);
    }
  };
}
