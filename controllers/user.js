const user = require("../models/user.js");

module.exports.renderSignupform = (req,res)=>{
    res.render("users/signup.ejs");
}

module.exports.signup = async(req,res)=>{
    try{
    let {username,password,email} = req.body;
    let newuser = new user({email,username});
    let registeruser = await user.register(newuser,password)
    console.log(registeruser);
    req.login(registeruser, (err)=> {
     if (err) { return next(err); }
    req.flash("success","Welcome to Wanderlust!");
    res.redirect("/listing");        
});
}catch(e){
   req.flash("error",e.message);
   res.redirect("/signup")
}
};

module.exports.renderloginform = (req,res)=>{
    res.render("users/login.ejs");
}

module.exports.login = async(req,res)=>{
    req.flash("success","Welcome back to wnaderlust!");
    let redirecturl = res.locals.redirectUrl || "/listing";
    res.redirect(redirecturl);
}

module.exports.logout = (req,res,next)=>{
    req.logout((err)=>{
        if(err){
            return next(err);
        }
        req.flash("success","you are logged out");
        res.redirect("/listing");
    });
}