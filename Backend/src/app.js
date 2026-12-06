const express = require('express');
const cors = require('cors')
const dns = require('dns');
dns.setServers(['8.8.8.8', '8.8.4.4']);
const connectDB = require('./db/db');
// const noteModel = require('./modals/post.model');
const authRoutes=require('./routes/auth.routes')
const multer = require('multer');
// const uploadFile = require('./services/storage.services');
const postRoutes=require('./routes/post.routes')
const cookieParser = require('cookie-parser');

require('dotenv').config()

const app = express();
app.use(cookieParser());
app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true
}));
app.use(express.json());

connectDB();

const upload = multer({ storage: multer.memoryStorage() });

app.use('/api/auth',authRoutes)

app.use('/api',postRoutes)



module.exports = app;
