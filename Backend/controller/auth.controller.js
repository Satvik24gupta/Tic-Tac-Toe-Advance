const usersModel = require("../models/users.model")
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')

async function register(req, res){
    try {
        console.log("Hello world")
        const {username, password, email} = req.body;
        if(!username || !password || !email){
            return res.status(400).json({
                success: false,
                message: "Username, password and email are required"
            });
        }
        const saltRounds = 10;
        const hashedPassword = await bcrypt.hash(password, saltRounds);

        const user = await usersModel.create({username:username, password:hashedPassword, email:email});
        if(user){
            return res.status(201).json({
                success: true,
                data: user,
                message: "User Created successfullt"
            })
        }
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

async function login(req, res){
    try {
        const {username, password} = req.body;
        if(!username || !password){
            return res.status(400).json({
                success: false,
                message: "Username and password are required"
            });
        }
        const user = await usersModel.findOne({username:username});
        if(user){
            const isMatch = await bcrypt.compare(password, user.password);
            if(isMatch){
                const token = jwt.sign(
                    {id:  user._id},
                    process.env.JWT_SECRET,
                    {expiresIn: "1d"}                    
                )
                res.cookie("token", token, {
                    httpOnly:true,
                    secure:false,
                    sameSite:"lax",
                    maxAge:24*60*60*1000
                })
                return res.status(200).json({
                    success: true,
                    message: "User logged in",
                    data: user
                })
            }
        }
        return res.status(401).json({
            success: false,
            message: "Invalid credential"
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}


function logout(req, res){
    try {
        res.clearCookie("token", {
            httpOnly:true,
            secure:false,
            sameSite:"lax"
        })
        return res.status(200).json({
            success: true,
            message: "Logged out successfully"
        });
    } catch (error) {
        return res.status(500).json({
            success: true,
            message: "Unexpected error occured"
        });
    }
}

function isAuthenticated(req, res){
    try {
        const token = req.cookies.token;
        console.log(req.cookies.token)
        if(!token){
            res.status(401).json({
                success: false,
                message: "User not logged in"
            })
        }
        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        if(decoded){
            res.status(200).json({
                success: true,
                message: "User is Authenticated"
            })
        }
    } catch (error) {
        res.status(401).json({
            success: false,
            message: "Token is invalid or expired"
        })
    }
}

module.exports = {
    login,
    logout,
    register,
    isAuthenticated
}