const express = require('express')
const HTTP_SERVER = express()
const cors = require('cors')
const PORT = process.env.PORT || 5000
require('./dbConfig')
const path = require('path');

HTTP_SERVER.use(cors())
HTTP_SERVER.use(express.json())
HTTP_SERVER.use(express.urlencoded({extended:false}))

const imagePath = path.join(process.cwd(), 'Controller', 'Product','Image');
HTTP_SERVER.use('/api/Product/Image', express.static(imagePath));
const serviceImagePath = path.join(process.cwd(), 'Controller', 'Service','Image');
HTTP_SERVER.use('/api/Service/Image', express.static(serviceImagePath));

HTTP_SERVER.get('/',(req,res)=>{
    res.send('Server is running')
})

HTTP_SERVER.listen(PORT,()=>{
    console.log(`Server is running on PORT ${PORT}`)
})

HTTP_SERVER.use('/', require('./app'))