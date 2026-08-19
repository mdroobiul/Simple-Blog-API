const { read } = require("node:fs");
const { blogModel } = require("../models/model");

//Creat blog
async function blogCreate (req, res) {
    const info = req.body

    try{
        const newBlog = await blogModel.create(info);
        res.status(201).json({success:true,message:"Blog created successfully",data:newBlog});
    } catch(error){
        res.status(400).json({success:false, message:"Failed to creat blog", error: error.message});
    }
};

//All Blog
async function getAllBlog (req, res) {
    try{
        const blogs = await blogModel.find();
        res.status(200).json({success:true,message:"Blog created successfully,data:blogs",data:blogs});
    } catch(error){
        res.status(400).json({success:false,message:"Failled to fatch blogs",error:error.message});
    }
}

//One Blog

async function oneBlog(req, res){
    try{
    const { id } = req.params;
    const blog = await blogModel.findById(id);
        if(!blog){
            return 
            res.status(404).json({success:false,message:"BLog not found",data:null});
        }
        
       res.status(200).json({success:true,message:"Blog fetched successfully",data:blog})
    } catch(error){
        res.status(500).json({success:false,message:"Failed to fetch blog",data:error.message})
    }
}



module.exports = {   blogCreate, getAllBlog, oneBlog }