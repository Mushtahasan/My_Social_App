const mongoose= require('mongoose');

const noteSchema= new mongoose.Schema({
    imageId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'user', 
    },
    fileurl:String,
    caption:String
})

const noteModel=mongoose.model('post',noteSchema)
module.exports=noteModel;