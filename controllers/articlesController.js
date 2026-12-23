

const articles = [
    {
        id: 1,
        title: 'Що таке JavaScript?',
        content: 'JavaScript додає інтерактивність вебсторінкам.'
    },
    {
        id: 2,
        title: 'Знайомство з Node.js',
        content: 'Node.js дозволяє запускати JavaScript поза браузером.'
    },
    {
        id: 3,
        title: 'Основи Express',
        content: 'Express допомагає створювати вебсервери на Node.js.'
    }
];







export const getArticles = (req, res) => {
    res.render('articles/index.ejs', {articles});
};

export const createArticle = (req, res) => {
    res.send('Post article route');
};


export const getArticleById = (req, res) => {
    const articleId = Number(req.params.articleId);

    const article = articles.find(article => article.id === articleId);

    if (!article) {
        return res.status(404).send('Article not found');
    }

    res.render('articles/show.ejs', { article });
};


export const updateArticle = (req, res) => {
    const articleId = req.params.articleId;
    res.send(`Put article by id route: ${articleId}`);
};

export const deleteArticle = (req, res) => {
    const articleId = req.params.articleId;
    res.send(`Delete article by id route: ${articleId}`);
};

