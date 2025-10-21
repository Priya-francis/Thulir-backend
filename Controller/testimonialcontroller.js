const Model=require('../Model/testimonialmodel')
exports.create=async(req,res)=>{
    try{
        const{name,rating,review}=req.body
        const Doc=new Model({name,rating,review})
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
        const {name,rating,review}=req.body
        const updateObj={}
        if(name) updateObj.name=name
        if(rating) updateObj.rating=rating
        if(review) updateObj.review=review
           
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


