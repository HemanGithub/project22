const express = require("express");
const router = express.Router();

// Index users
router.get("/",(req,res)=>{
    res.send("Get for users");
})

//show users
router.get("/:id",(req,res)=>{
    res.send("Get for user id");
})

//post users
router.post("/",(req,res)=>{
    res.send("Post for users")
})

router.delete("/:id",(req,res)=>{
    res.send("Delete for users")
})

module.exports = router;