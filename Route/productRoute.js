const express = require('express')

const {Router} = express
const router = Router()

const {create,getAll,getById,update,remove,imageupload} = require('../Controller/productcontroller')


router.get('/getall',getAll)
router.post('/update',update)
router.post('/remove',remove)
router.get('/getbyid',getById)
router.post('/create',create)
router.post('/imageupload',imageupload);



module.exports = router