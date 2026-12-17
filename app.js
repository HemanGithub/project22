if(process.env.NODE_ENV !="production"){
    require('dotenv').config();
}
// console.log(process.env.secreat); 
const express = require("express");
const app = express();
const mongoose = require("mongoose");
const listing = require("./models/listing.js");
const path = require("path");
const ejsMate = require("ejs-mate");
const wrapasync = require("./utils/wrapasycn.js");
const ExpressError= require("./utils/ExrpessError.js");
app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.urlencoded({extended:true}));
app.use(express.static(path.join(__dirname,"/public")))
app.engine("ejs",ejsMate);
const review = require("./models/review.js");
const {listingSchema,reviewSchema} = require("./schema.js")
const Listing = require("./routers/listing.js");
const Review = require("./routers/review.js");
const userRouter = require("./routers/user.js");
const methodoverride = require("method-override");
const session = require("express-session") ;
const MongoStore = require('connect-mongo').default;
const flash = require("connect-flash");
const passport = require("passport");
const LocalStrategy = require("passport-local");
const user = require("./models/user.js");

app.use(methodoverride("_method"));

// const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";
const dburl = process.env.ATLASDB_URL;

async function main(){
    await mongoose.connect(dburl);
}
main().then(()=>{
    console.log("connected to DB");
}).catch((err)=>{
    console.log(err);
});

const store = MongoStore.create({
    mongoUrl:dburl,
    crypto:{
        secret:process.env.SECRET
    },
    touchAfter:24 * 3600,
})

store.on("error",()=>{
    console.log("Error in Mongo session store",err);
})

const sessionOption = {
    store,
    secret : process.env.SECRET,
    resave:false,
    saveUninitialized:true,
    cookie:{
        expires:Date.now() + 7*24*60*60*1000,
        maxAge:7*24*60*60*1000,
        httpOnly:true,
        },
}

// app.get("/",(req,res)=>{
//     res.send("Hi i am root")
// })
app.use(session(sessionOption));
app.use(flash());

app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(user.authenticate()));

passport.serializeUser(user.serializeUser());
passport.deserializeUser(user.deserializeUser());
// const listingvalidation = (req,res,next)=>{
//       let {error} = listingSchema.validate(req.body.list);
//     // console.log(error);
//        if(error){
//         let errMsg = error.details.map((el)=>el.message).join(",");
//         throw new ExpressError(400,errMsg);
//        }    
//        else{
//         next();
//        }
// }
// const reviewvalidation = (req,res,next)=>{
//       let {error} = reviewSchema.validate(req.body);
//     // console.log(error);
//        if(error){
//         let errMsg = error.details.map((el)=>el.message).join(',');
//         throw new ExpressError(400,error);
//        }    
//        else{
//         next();
//        }
// }

app.use((req,res,next)=>{
    res.locals.success = req.flash("success");
    res.locals.error = req.flash("error");
    res.locals.currUser = req.user;
    next();
})
// app.get("/demouser",async(req,res)=>{
//     let fakeuser = new user({
//         email:"student@gmail.com",
//         username:"delta-student2"
//     });
//     let registeredUser = await user.register(fakeuser,"helloworld");
//     res.send(registeredUser);
// })

app.use("/listing",Listing);
app.use("/listing/:id/reviews",Review);
app.use("/",userRouter);
// app.get("/listing",wrapasync(async(req,res)=>{
//     let alllisting =await listing.find();
//     res.render("listing/index.ejs",{alllisting});
//     // console.log(alllisting);
// }))
// //new
// app.get("/listing/new",(req,res)=>{
//     res.render("listing/new");
// })
// app.post("/listings",listingvalidation,wrapasync(async (req,res,next)=>{
//     let newlisting = new listing(req.body.list);
//     await newlisting.save();
//     res.redirect("/listing");
// }))
// //edit
// app.get("/listings/:id/edit",wrapasync(async(req,res)=>{
//       let {id} = req.params;
//     let Listing = await listing.findById(id);
//     res.render("listing/edit.ejs",{Listing});
// }))
// //update
// app.post("/listing/:id",listingvalidation,wrapasync(async(req,res)=>{
//     let {id} = req.params;
//     await listing.findByIdAndUpdate(id, {...req.body.list});
//     res.redirect(`/listings/${id}`);
// }))
// //show
// app.get("/listings/:id",wrapasync(async(req,res)=>{
//     let {id} = req.params;
//     let Listing = await listing.findById(id).populate("review");
//     res.render("listing/show",{Listing});
// }))
// //delete
// app.post("/listings/:id",wrapasync(async(req,res)=>{
//     let {id} = req.params;
//     let deletedlisting = await listing.findByIdAndDelete(id);
//     console.log(deletedlisting);
//     res.redirect("/listing");
// }))
// //review
// app.post("/listing/:id/reviews",reviewvalidation,wrapasync(async(req,res)=>{
//      let Listing = await listing.findById(req.params.id); 
//      let newReview = new review(req.body.review);
//      Listing.review.push(newReview);
//      await newReview.save();
//      await Listing.save();
//     //  console.log("review saved");
//     //  res.send("review saved");
//     res.redirect(`/listings/${Listing._id}`);   
// }))
// //delete review route
// app.post("/listings/:id/review/:reviewId",wrapasync(async(req,res)=>{
//     let {id,reviewId} = req.params;
//     await listing.findByIdAndUpdate(id,{$pull:{review:reviewId}});
//     await review.findByIdAndDelete(reviewId);
//     res.redirect(`/listings/${id}`);
// }))

app.get("/testlisting",async(req,res)=>{
    let samplelisting = new listing({
        title:"My new villa",
        description:"By the Beach",
        price:1200,
        location:"calangute,Goa",
        country:"India"
    })
    await samplelisting.save();
    console.log("same was saved");
    res.send("successful testing");
})
app.all(/.*/,(req,res,next)=>{
    next(new ExpressError(404,"page not found"));
});
app.use((err,req,res,next)=>{
    let {statuscode=500,message="Something went wrong"} = err;
    res.status(statuscode).render("listing/error.ejs",{message});
})
app.listen(3000,()=>{
    console.log("Running at port 3000");
})
