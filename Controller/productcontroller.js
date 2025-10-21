const Model=require('../Model/productmodel')
const path = require('path')
const multer = require('multer')

exports.create=async(req,res)=>{
    try{
        const{name,image,price,desc,rating}=req.body
        const Doc=new Model({name,image,price,desc,rating})
        await Doc.save()
        return res.json({Message:"successfully created",Doc})
    }
    catch(err){
        return res.json({Message:"something went wrong",error:err.message})
    }
    
}
exports.getAll=async(req,res)=>{
    try{
        
        const Doc=await Model.find({})
        return res.json({Message:"successfully fetched data",Doc})
    }
    catch(err){
        return res.json({Message:"Something went wrong",error:err.message})
    }
}


exports.getById=async(req,res)=>{
    try{
        const{id}=req.body
        const Doc=await Model.findById(id)
        return res.json({Message:"Success",Doc})
    }
    catch(err){
        return res.json({Message:"something went wrong",error:err.message})
    }
}


exports.update=async(req,res)=>{
    try{
        const {id}=req.body
        const {name,image,price,desc,rating}=req.body
        const updateObj={}
        if(name) updateObj.name=name
        if(image) updateObj.image=image
        if(price) updateObj.price=price
        if(desc) updateObj.desc=desc
        if(rating) updateObj.rating=rating
        
        const Doc=await Model.findByIdAndUpdate(id,updateObj,{new:true})
        if(!Doc){
            return res.json({Message:"Document not found"})
        }

        return res.json({Message:"Document updated successfully",Doc})
    }
    catch(err){
        return res.json({Message:"Something went wrong", error:err.message})
    }
}


exports.remove=async(req,res)=>{
    try{
        const {id} = req.body
        const Doc=await Model.findByIdAndDelete(id);
        
        if(!Doc){
            return res.json({Message:"Document not found"})
        }
        return res.json({Message:"Document deleted successfully"})
    }
    catch(err){
        return res.json({Message:"Something went wrong"})
    }
}



exports.imageupload = async(req,res,next)=>{
    try
    {
        let uploadedFileName = '';
        const filePath = path.join(__dirname + '/Product/Image');
        const UploadStorage = multer.diskStorage({
            destination:filePath,
            filename:(req,file,cb)=>{
                const originalname = file.originalname; //sample.jpg
                const fileExtension = path.extname(originalname); //.jpg
                const uniqueSuffix = Date.now(); //12332123123
                const newFileName = path.basename(originalname,fileExtension)+ '_' + uniqueSuffix + fileExtension;
                                                //sample_12332123123.jpg
                uploadedFileName = '/api/Product/Image/' + newFileName ;

                cb(null,newFileName)
            }
        });
        const upload = multer({storage:UploadStorage}).single('image');

        upload(req,res,async function(err){
            if(err){
                return res.status(500).json({command :"Error Uploading file",err})
            }
            res.status(200).json({ImageUploaded:uploadedFileName})
        })
    }
    catch(err){
        res.status(500).json({message : err.message});
    }
}
