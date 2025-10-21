const Model=require('../Model/usermodel')
exports.create=async(req,res)=>{
    try{
        const {name,phoneno,mail,password}=req.body
        const Doc= new Model({name,phoneno,mail,password,})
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
        return res.json({Message:"Fetched Successfully",Doc})

    }
    catch(err){
        return res.json({Message:"Something went wrong", error:err.message})
    }
}

exports.getById=async(req,res)=>{
    try{
         const{id}=req.body
         const Doc= await Model.findById(id)
         if(!Doc) return res.json({Message:"File not found"})

         return res.json({Message:"success",Doc})   
    }
    catch(err){
        return res.json({Message:"something went wrong"})
    }   
}


exports.update=async(req,res)=>{
    try{
        const {id}=req.body
        const {name,password,phoneno,mail}=req.body
        const updateObj={}
        if(name) updateObj.name=name
        if(password) updateObj.password=password
        if(phoneno) updateObj.phoneno=phoneno
        if(mail) updateObj.mail=mail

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

exports.signup = async (req, res) => {
  try {
    const { name, password, phoneno, mail } = req.body;

    const existingUser = await Model.findOne({ mail });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const newUser = new Model({ name, password, phoneno, mail });
    await newUser.save();

    return res.status(201).json({ message: "User created successfully", user: newUser });
  } catch (err) {
    return res.status(500).json({ message: "Something went wrong", error: err.message });
  }
};


exports.login = async (req, res) => {
  try {
    const { mail, password } = req.body;

    
    const user = await Model.findOne({ mail });
    if (!user) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    
    if (user.password !== password) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    return res.status(200).json({
      message: "Login successful",
      user: {
        id: user._id,
        name: user.name,
        mail: user.mail,
        phoneno: user.phoneno,
      },
    });
  } catch (err) {
    return res.status(500).json({ message: "Something went wrong", error: err.message });
  }
};

