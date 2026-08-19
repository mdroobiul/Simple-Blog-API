const express = require("express");
const router = express.Router();

const { blogCreate, getAllBlog, oneBlog } = require("../controllers/controller");
const loggerMiddleware = require("../middlewares/middleware");

router.post("/blog", loggerMiddleware, blogCreate)
router.get("/blogs", loggerMiddleware, getAllBlog)
router.get("/blogs/:id", loggerMiddleware ,oneBlog)


module.exports = router