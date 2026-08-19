const mongoose = require("mongoose")
const { title } = require("node:process")

const BlogSchema = new mongoose.Schema({
    title: {type:String,required:true,trim:true},
    description: {type:String,required:true},
    author:{type:String,required:true,trim:true}
},
{timestamps:true}
);

const blogModel = mongoose.model("Blog", BlogSchema)

module.exports = { blogModel }