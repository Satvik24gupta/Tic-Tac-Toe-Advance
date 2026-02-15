const express = require('express');
const app = express();
const dotenv = require('dotenv');
dotenv.config();
const PORT = process.env.PORT;
const cors = require('cors')
app.use(cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  }))

const cookieParser = require('cookie-parser')
app.use(cookieParser())

const connectDB = require('./database/db.js');
const authRoutes = require('./routes/auth.route.js')
const homeRoutes = require('./routes/home.route.js')
app.use(express.json());


connectDB()

app.get('/', (req, res)=>{
    res.send("Welcome to Tic Tac Toe Game");
})

app.use("/auth", authRoutes)
app.use("/", homeRoutes)

app.listen(PORT, ()=>{
    console.log("Server is running at http://localhost:"+PORT);
})