const uploadFile=require('../services/storage.services');
const noteModel=require('../modals/post.model');
const multer = require('multer');


const upload = multer({ storage: multer.memoryStorage() });

async function createPost(req,res){
    const data=req.body;
    if(!req.file){
        return res.status(400).json({error:'Image file is required'});
    }

    const result= await uploadFile(req.file.buffer);
    const newPost=await noteModel.create({
       imageId: req.user.id,
        fileurl:result.url,
        caption:data.description
    });
    return res.status(201).json({
        message:"Data saved successfully",
        newPost
        
    })

}
async function getAllPost(req,res){
    const postdata= await noteModel.find({imageId:req.user.id});
    return res.status(200).json({
        message:"Data fetched successfully",
        postdata
    })
}

async function deletePost(req,res){
    const postId=req.params.postId;
    await noteModel.findByIdAndDelete(postId);
    return res.status(200).json({
        message:"Post deleted successfully"
    })
}

module.exports={createPost, getAllPost, deletePost}