const mongoose=require('mongoose')
const {Schema,model}=mongoose
const adminSchema=new Schema({
    name:{type:String},
    password:{type:String},
    // mail: { type: String, required: true, unique: true }
})

module.exports=model('admin',adminSchema)

