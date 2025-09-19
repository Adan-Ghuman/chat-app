import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import authRoutes from './routes/auth.route.js';
import messageRoutes from './routes/message.route.js';

dotenv.config();

const app = express();
const __dirname = path.resolve();

const PORT = process.env.PORT || 3000;

app.use("/api/auth", authRoutes);
app.use("/api/messages", messageRoutes)


if (process.env.NODE_ENV === 'production') {
    app.use(express.static(path.join(__dirname, "../client/dist")));
    app.get(/.*/, (req, res) => {
        res.sendFile(path.join(__dirname, "../client/dist/index.html"));
    });
}

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});