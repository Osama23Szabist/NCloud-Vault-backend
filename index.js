const express = require('express');
const app = express();
require('dotenv').config();

app.use(express.json());

const authRoutes = require('./routes/auth');
app.use('/auth', authRoutes);

const passwordRoutes = require('./routes/passwords');
app.use('/passwords', passwordRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));