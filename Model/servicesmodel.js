const mongoose=require('mongoose')
const {Schema,model}=mongoose
const servicesSchema=new Schema({
    name:{type:String},
    image: {
    type: String,
    default: "",      
  },
    desc:{type:String},   
})

module.exports=model('services',servicesSchema)
 