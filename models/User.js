const mongoose =  require("mongoose")
const userSchema =  new mongoosa.Schema({
     username:{
        type:String,
        required:true,
        trim: true,
     },
     email :{
        type:string,
        unique: true,
        lowercase:true
     },
     passwrd:{
        type :string,
          required:true,
     }

},{timestamps:true})

const User = mongoose.model("user",userSchema);
module.exports = user;