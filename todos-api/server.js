const express = require('express');
const todoRoutes = require('./routes/todos');

const app = express();
app.use(express.json());
app.use('/api/todos', todoRoutes);

app.listen(3000, () => console.log('Server running on port 3000'));
