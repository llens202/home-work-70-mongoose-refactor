
// Валідація даних користувача.

export function validateUserInput(req, res, next) {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
        return res.status(400).send('Missing required fields: name, email and password');
    }

    next();
}