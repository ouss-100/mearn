const express = require('express');
const app = express();
const PORT = process.env.PORT;


app.use(express.json());


app.use((req, res, next) => {
  console.log(`[${new Date().toLocaleTimeString()}] ${req.method} ${req.originalUrl}`);
  next();
});

const articles = [
  { id: 1, title: 'Introduction to MERN Stack', author: 'Admin' },
  { id: 2, title: 'Mastering Asynchronous Node.js', author: 'Admin' }
];

const users = [
  { id: 1, name: 'Youssef', email: 'youssef@polytechnique.tn', role: 'student' },
  { id: 2, name: 'Aya', email: 'aya@polytechnique.tn', role: 'student' },
  { id: 3, name: 'Karim', email: 'karim@polytechnique.tn', role: 'student' }
];

app.get('/', (req, res) => {
  res.status(200).send('<h1>MERN Blog API is operational</h1>');
});

app.get('/about', (req, res) => {
  res.status(200).json({
    application: 'MERN Blog API',
    course: 'MERN Stack Course - Week 1: Back-End Foundations & Advanced JavaScript Practice',
    institution: 'École Polytechnique de Sousse',
    version: '1.0.0'
  });
});

app.get('/api/users', (req, res) => {
  res.status(200).json({
    total: users.length,
    users
  });
});

app.get('/api/articles', (req, res) => {
  res.status(200).json({
    total: articles.length,
    articles
  });
});

app.post('/api/articles', (req, res) => {
  const { title, author = 'Anonymous' } = req.body;

  if (!title) {
    return res.status(400).json({
      error: 'The title field is mandatory.'
    });
  }

  const newArticle = {
    id: Date.now(),
    title,
    author
  };

  articles.push(newArticle);

  return res.status(201).json({
    message: 'Article created successfully!',
    article: newArticle
  });
});

app.post('/contact', (req, res) => {
  const { email, message } = req.body || {};

  if (!email || !message) {
    return res.status(400).json({
      error: 'Both email and message fields are mandatory.'
    });
  }

  return res.status(200).json({
    success: true,
    message: 'Your message has been received. Thank you for contacting us!',
    data: { email, message }
  });
});

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
