const jwt = require("jsonwebtoken")

function authMiddleWare(req, res, next) {
    try {
        const token = req.cookies.token
        console.log("Token : ", token)
        if(!token){
            res.status(401).json({
                success: false,
                message: "User not logged in"
            })
        }
        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        req.user = decoded;
        next();
    } catch (error) {
        res.status(401).json({
            success: false,
            message: "Token is invalid or expired"
        })
    }
}

module.exports = authMiddleWare;