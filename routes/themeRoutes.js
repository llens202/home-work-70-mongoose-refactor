import express from 'express';
import { setTheme, getTheme } from '../controllers/themeController.js';

const router = express.Router();

router.post('/', setTheme);
router.get('/', getTheme);

export default router;