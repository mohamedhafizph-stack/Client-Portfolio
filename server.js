import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import userRoutes from './routes/user.js';
import chatRouter from "./routes/chat.js";

const app = express();

// --- ADDED MIDDLEWARE ---
// These two lines allow Express to read the data sent from your EJS contact form
app.use(express.json()); 
app.use(express.urlencoded({ extended: true }));
// ------------------------

// Manually define __dirname for ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// View engine setup
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Serve static files
app.use(express.static(path.join(__dirname, 'public')));

// Routes
app.use("/api/chat", chatRouter);
app.use('/', userRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});