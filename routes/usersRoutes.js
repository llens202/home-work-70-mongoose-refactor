import express from 'express';
import { validateUserInput } from '../middlewares/usersMiddleware.js';
import { basicAuth } from '../middlewares/basicAuth.js';
import { getUsers, createUser, getUserById, updateUser,
  deleteUser, } from '../controllers/usersController.js';


const router = express.Router();

router.get('/', (req, res, next) => {
    if (!req.isAuthenticated()) {
        return res.status(401).json({
            message: 'Unauthorized'
        });
    }

    next();
}, getUsers);

router.post('/', (req, res, next) => {
    if (!req.isAuthenticated()) {
        return res.status(401).json({
            message: 'Unauthorized'
        });
    }

    next();
}, validateUserInput, createUser);

router.get('/:userId', basicAuth, getUserById);
router.put('/:userId', basicAuth, updateUser);
router.delete('/:userId', basicAuth, deleteUser);


export default router;