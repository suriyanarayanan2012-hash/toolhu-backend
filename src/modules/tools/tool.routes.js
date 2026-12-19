import { Router } from 'express';
import { getTool, getTools } from './tool.controller.js';
const router = Router();
router.get('/', getTools);
router.get('/:slug', getTool);
export default router;
