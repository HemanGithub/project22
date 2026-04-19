const express = require("express");
const router = express.Router();

// Index posts
router.get("/",(req,res)=>{
    res.send("Get for posts");
})

//show posts
router.get("/:id",(req,res)=>{
    res.send("Get for post id");
})

//post users
router.post("/",(req,res)=>{
    res.send("Post for posts")
})

router.delete("/:id",(req,res)=>{
    res.send("Delete for posts")
})

module.exports = router;