const express = require("express");
const router = express.Router({mergeParams:true});
const {listingSchema,reviewSchema} = require("../schema.js");
const ExpressError= require("../utils/ExrpessError.js");
const wrapasync = require("../utils/wrapasycn.js");
const review = require("../models/review.js");
const listing = require("../models/listing.js");
const {reviewvalidation,isLoggedIn,isReviewAuthor,saveRedirectUrl} = require("../middleware.js")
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
const reviewcontroller = require("../controllers/reviews.js");

//review
router.post("/",isLoggedIn,reviewvalidation,wrapasync(reviewcontroller.createreview
//     async(req,res)=>{
//      let Listing = await listing.findById(req.params.id); 
//      let newReview = new review(req.body.review);
//      newReview.author=req.user._id;
//     //  console.log(req.body.review);
//      Listing.review.push(newReview);
//      await newReview.save();
//      await Listing.save();
//     //  console.log("review saved");
//     //  res.send("review saved");
//      req.flash("success","New Review Created");
//     res.redirect(`/listing/${Listing._id}`);   
// }
))
//delete review route
router.post("/:reviewId",isLoggedIn,isReviewAuthor,wrapasync(reviewcontroller.destroyreview
//     async(req,res)=>{
//     let {id,reviewId} = req.params;
//     await listing.findByIdAndUpdate(id,{$pull:{review:reviewId}});
//     await review.findByIdAndDelete(reviewId);
//      req.flash("success","Review Deleted");
//     res.redirect(`/listing/${id}`);
// }
))  

module.exports = router;