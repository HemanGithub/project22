const listing = require("./models/listing.js");
const {listingSchema,reviewSchema} = require("./schema.js");
const ExpressError= require("./utils/ExrpessError.js");
const Review = require("./models/review.js");
module.exports.isLoggedIn = (req,res,next)=>{
    if(!req.isAuthenticated()){
        req.session.redirectUrl= req.originalUrl;
        req.flash("error","you must be logged in to create listing");
        return res.redirect("/login");
    }else{
        next();
    }
}
module.exports.saveRedirectUrl = (req,res,next)=>{
    if(req.session.redirectUrl){
        res.locals.redirectUrl= req.session.redirectUrl;
    }
    next();
}

module.exports.owner = async(req,res,next)=>{
    let {id} = req.params;
    let Listing =await listing.findById(id);
    if(!Listing.owner.equals(res.locals.currUser._id)){
        req.flash("error","you are not the owner of the listing");
        return res.redirect(`/listing/${id}`);  
    }
    next();
}

module.exports.listingvalidation = (req,res,next)=>{
      let {error} = listingSchema.validate(req.body.list);
    // console.log(error);
       if(error){
        let errMsg = error.details.map((el)=>el.message).join(",");
        throw new ExpressError(400,errMsg);
       }    
        next();
       
}

module.exports.reviewvalidation = (req,res,next)=>{
      let {error} = reviewSchema.validate(req.body);
    //   console.log(error);
       if(error){
        let errMsg = error.details.map((el)=>el.message).join(',');
        throw new ExpressError(400,error);
       }    
        next();
}

module.exports.isReviewAuthor = async(req,res,next)=>{
    let { id , reviewId} = req.params;
    let review =await Review.findById(reviewId);
    if(!review.author.equals(res.locals.currUser._id)){
        req.flash("error","you are not the author of the review");
        return res.redirect(`/listing/${id}`);  
    }
    next();
}