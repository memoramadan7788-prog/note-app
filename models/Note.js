const mongoose =  require("mongoose")
const noteschema = new mongoose.Schema({
    content:{
        Type:String,
          required:true
    },
    iscompleted:{
        Type:Boolean,
        default:false
    },
    user:{
        Type:mongoose.Schema.Types.ObjectId,
        ref:"user" ,
        required:true,

    }

},{timestamps:true})
const Note =  mongoose.model("Note",noteschema);

mongoose.model.exports = Note;