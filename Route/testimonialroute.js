const express = require('express')
const {Router} = express
const router = Router()

const {create,getAll,getById,update,remove} = require('../Controller/testimonialcontroller')

router.post('/create',create)
router.get('/getall',getAll)
router.post('/update',update)
router.post('/remove',remove)
router.get('/getbyid',getById)

module.exports = router