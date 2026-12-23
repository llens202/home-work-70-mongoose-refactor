export const setTheme = (req, res) => {
    const { theme } = req.body;

    if (theme !== 'light' && theme !== 'dark') {
        return res.status(400).send('Invalid theme');
    }

    res.cookie('theme', theme);

    res.status(200).json({
        message: 'Theme saved successfully',
        theme
    });
};

export const  getTheme = (req, res) => {
    const theme = req.cookies.theme;

    res.status(200).json({
        theme: theme || 'not set'
    });
};