const express = require("express");
const app = express();
const users = require("./routers/user.js");
const posts = require("./routers/posts.js");
const path = require("path");
const flash = require("connect-flash");
// const cookieParser = require("cookie-parser");
// app.use(cookieParser("secreatcode"));
// app.use("/users",users);
// app.use("/posts",posts);
app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
const session = require("express-session");
const sessionOptions = {
    secret:"mysupersecreatstring",
    resave:false,
    saveUninitialized:true,
}
app.use(session(sessionOptions));
app.use(flash());
app.use((req,res,next)=>{
    res.locals.successmsg = req.flash("success");
    res.locals.errormsg = req.flash("error");
    next();
})
app.get("/register",(req,res)=>{
    let {name="anonymous"} = req.query;
    req.session.name=name;
    if(name === "anonymous"){
        req.flash("error","user not registered");
    } else{
    req.flash("success","user register successfull!");
    }
    res.redirect("/hello");
})
app.get("/hello",(req,res)=>{
    res.render("page.ejs",{name : req.session.name});
    // res.send(`hello,${req.session.name}`);
})
// app.get("/getcookies",(req,res)=>{
//     res.cookie("greet","hello");
//     res.cookie("madein","india");
//     res.send("sent you some cookies");
// })
// app.get("/greet",(req,res)=>{
//     let {name='anonymous'} =req.cookies;
//     res.send(`Hi ${name}`);
// })
app.get("/reqcount",(req,res)=>{
    if(req.session.count){
        req.session.count++
    }
    else{
        req.session.count=1;
    }
    res.send(`you sent a request ${req.session.count} times`);
})
app.get("/test",(req,res)=>{
    res.send("test successful!");
})
// app.get("/",(req,res)=>{
//     console.dir(req.cookies);
//     res.send("HI I am root route");
// })

// app.get("/getsignedcookie",(req,res)=>{
//     res.cookie("made-in","India",{signed:true});
//     res.send("signed cookie sent");
// })
// app.get("/verify",(req,res)=>{
//     console.log(req.signedCookies);
//     res.send("verfied");
// })
app.listen(4000,()=>{
    console.log("Running at port 4000");
})