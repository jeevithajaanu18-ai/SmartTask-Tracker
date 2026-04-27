const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./database/config/db');

// Load env vars
dotenv.config();

// Connect to database
connectDB();

const app = express();

// Body parser
app.use(express.json());

// Enable CORS
app.use(cors());

// Routes
const tasks = require('./routes/taskRoutes');

// Mount routers
app.use('/api/tasks', tasks);

const PORT = process.env.PORT || 5000;

app.listen(PORT, console.log(`Server running on port ${PORT}`));
