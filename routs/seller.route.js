const express = require('express')
const { register, login } = require('../controlers/seller.controller')
const router = express.Router()

router.post('/login',login)
router.post('/register',register)



module.exports = router;