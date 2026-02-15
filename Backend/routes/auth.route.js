const express = require('express')
const { login, register, logout, isAuthenticated } = require('../controller/auth.controller')
const router = express.Router()

router.post('/login', login)
router.post('/register', register)
router.post('/logout', logout)
router.post('/isAuthenticated', isAuthenticated)

module.exports = router