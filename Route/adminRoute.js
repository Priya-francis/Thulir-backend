const express = require('express')
const {Router} = express
const router = Router()

const {create,getAll,getById,update,remove,signup,login} = require('../Controller/admincontroller')

router.post('/create',create)
router.get('/getall',getAll)
router.post('/update',update)
router.post('/remove',remove)
router.get('/getbyid',getById)
router.post('/signup',signup)
router.post('/login',login)

module.exports = router
