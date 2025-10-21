const mongoose=require('mongoose')
const {Schema,model}=mongoose
const contactSchema=new Schema({
    name:{type:String},
    phoneno: {
    type: String,
    required: true,
    match: [/^(\+91)?[0-9]{10}$/, "Please enter a valid phone number"],
},
    query:{type:String}
})

module.exports=model('contact',contactSchema)

