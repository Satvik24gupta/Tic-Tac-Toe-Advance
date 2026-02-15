const express = require('express')
const { login, register, logout } = require('../controller/auth.controller')
const authMiddleWare = require('../middleware/auth.middleware')
const router = express.Router()

router.get('/home', authMiddleWare, (req, res)=>{
    console.log("Welcome to home page")
    res.send("Welcome to home page")
    res.json({ userId: req.user.id });

})
router.get('/register', register)
router.get('/logout', logout)

module.exports = router