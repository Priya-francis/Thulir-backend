const mongoose=require('mongoose')
const {Schema,model}=mongoose
const testimonialSchema=new Schema({
    name:{type:String},
    rating:{type:Number},
    review:{type:String}    
})

module.exports=model('testimonial',testimonialSchema)
 