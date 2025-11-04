const mongoose = require("mongoose")
const dotevn = require('dotenv')
const bcrypt = require('bcrypt')
dotevn.config()

let URI = process.env.MONGODB_URI 

mongoose.connect(URI).then((respond)=>{
   console.log("Mongoos is connected Successfully");
}).catch((err)=>{
    console.log(err);
})


const userSchema = mongoose.Schema({
    firstName: { type:String, required:true},
    lastName : {type:String, required:true},
    email : {type:String, required:true, unique:true},
    password : {type:String, required:true},
    image:{ type: String },
    student:{type: mongoose.Schema.Types.ObjectId, ref: 'User'}
})


// To hash password 
userSchema.pre("save",function(next){ 
        bcrypt.hash(this.password,10,((err,hash)=>{
            this.password = hash
            next()
        }) )
})

let userModel = mongoose.model("User", userSchema)


module.exports = userModel