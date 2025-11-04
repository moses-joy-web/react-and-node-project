const express = require('express')
const router = express.Router()
const { signup, login, verifyToken,getUserInfo} = require('../controller/user.controller');

router.post('/signup',signup)
router.post('/login', login)
router.post('/verifytoken', verifyToken)
router.get('/getUserInfo', getUserInfo)

module.exports = router