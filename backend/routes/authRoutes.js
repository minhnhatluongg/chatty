import Router from "express";
import authController from "../controllers/authController.js";
import authMiddleware from "../middlewares/authMiddlewares.js";

const router = Router();

router.post('/register', authController.register);
router.post('/login', authController.login);
router.get('/me', authMiddleware, authController.me);
router.post('/logout', authMiddleware, authController.logout);

export default router;