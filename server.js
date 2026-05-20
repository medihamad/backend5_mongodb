const express = require('express');
const connectDB = require('./config/db');
const studentRouter = require('./routes/studentRoute');
require('dotenv').config();

const app = express()

app.use(express.json())

app.use('/api/v1', studentRouter)

connectDB();

app.listen(process.env.PORT, ()=>{
    console.log('listenning on port ', process.env.PORT)
})