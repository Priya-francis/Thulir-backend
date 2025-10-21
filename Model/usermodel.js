const mongoose=require('mongoose')
const {Schema,model}=mongoose
const userSchema=new Schema({
    name:{type:String},
    
    password:{type:String,required:true},
    
    phoneno:{type:String,required:true,unique:true},
    mail:{type:String,required:true,unique:true},

})

module.exports=model('user',userSchema)
