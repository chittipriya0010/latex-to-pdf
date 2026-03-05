const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { connectDB, sequelize } = require('./src/config/db');
const authRoutes = require('./src/routes/authRoutes');
const projectRoutes = require('./src/routes/projectRoutes');
const { errorHandler } = require('./src/middleware/errorHandler');

dotenv.config();

const app = express();

app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true,
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/projects', projectRoutes);

// Health check
app.get('/api/health', (req, res) => res.json({ status: 'OK', message: 'LaTeX Editor API running (MySQL)' }));

// Error handler
app.use(errorHandler);

const PORT = process.env.PORT || 5001;

// Connect to DB and Sync Models, then start server
connectDB().then(() => {
    sequelize.sync().then(() => {
        console.log('✅ MySQL Models synched successfully.');
        app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
    }).catch((err) => {
        console.error('❌ Failed to sync models:', err);
    });
});
