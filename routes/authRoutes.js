import { register } from '../controllers/authController.js';
import passport from '../config/passport.js';
import express from 'express';


const router = express.Router();

router.post('/register', register);
router.post(
    '/login',
    passport.authenticate('local'),
    (req, res) => {
        res.status(200).json({
            message: 'Login successful',
            user: {
                id: req.user.id,
                name: req.user.name,
                email: req.user.email
            }
        });
    }
);

router.post('/logout', (req, res, next) => {
    req.logout((err) => {
        if (err) {
            return next(err);
        }

        res.status(200).json({
            message: 'Logout successful'
        });
    });
});

export default router;