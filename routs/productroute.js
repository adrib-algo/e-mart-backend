const express = require('express');
const { createProduct, allProduct, deleteProduct } = require('../controlers/product.controlar');
const {auth} = require('../middleware/auth.middleware')

const router = express.Router()

router.post('/create',auth(['seller']),createProduct)
router.get('/all',auth(['seller','buyer']),allProduct)
router.delete('/delete/:id',auth('seller'),deleteProduct)


module.exports = router;