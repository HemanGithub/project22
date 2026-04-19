const express = require("express");
const router = express.Router();
const user = require("../models/user.js")
const wrapasync = require("../utils/wrapasycn.js");
const passport = require("passport");
const {saveRedirectUrl} = require("../middleware.js");
const userController = require("../controllers/user.js");

router
.route("/signup")
.get(userController.renderSignupform)
.post(wrapasync( userController.signup));

router
.route("/login")
.get(userController.renderloginform)
.post(saveRedirectUrl,passport.authenticate('local', { failureRedirect: '/login',failureFlash:true }),userController.login)
// router.get("/signup",userController.renderSignupform);
//     (req,res)=>{
//     res.render("users/signup.ejs");
// }

//signup
// router.post("/signup",wrapasync( userController.signup
//     async(req,res)=>{
//     try{
//     let {username,password,email} = req.body;
//     let newuser = new user({email,username});
//     let registeruser = await user.register(newuser,password)
//     console.log(registeruser);
//     req.login(registeruser, (err)=> {
//      if (err) { return next(err); }
//     req.flash("success","Welcome to Wanderlust!");
//     res.redirect("/listing");        
// });
// }catch(e){
//    req.flash("error",e.message);
//    res.redirect("/signup")
// }
// })
// ));

// router.get("/login",userController.renderloginform
//     (req,res)=>{
//     res.render("users/login.ejs");
// }
// )

// router.post("/login",saveRedirectUrl,passport.authenticate('local', { failureRedirect: '/login',failureFlash:true })
// ,userController.login)
// ,async(req,res)=>{
//     req.flash("success","Welcome back to wnaderlust!");
//     let redirecturl = res.locals.redirectUrl || "/listing";
//     res.redirect(redirecturl);
// }


router.get("/logout",userController.logout)
//     (req,res,next)=>{
//     req.logout((err)=>{
//         if(err){
//             return next(err);
//         }
//         req.flash("success","you are logged out");
//         res.redirect("/listing");
//     });
// }


module.exports = router;