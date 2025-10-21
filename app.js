const express = require('express')

const router = express()

router.use('/user', require('./Route/userRoute'))
router.use('/admin', require('./Route/adminRoute'))
router.use('/product', require('./Route/productRoute'))
router.use('/services', require('./Route/servicesroute'))
router.use('/testimonial', require('./Route/testimonialroute'))
router.use('/contact', require('./Route/contactroute'))
router.use('/cart',require('./Route/cartroute'))
router.use('/orders', require('./Route/orderRoute'))


module.exports = router
