const listing = require("../models/listing")
const review = require("../models/review");
module.exports.createreview = async(req,res)=>{
     let Listing = await listing.findById(req.params.id); 
     let newReview = new review(req.body.review);
     newReview.author=req.user._id;
    //  console.log(req.body.review);
     Listing.review.push(newReview);
     await newReview.save();
     await Listing.save();
    //  console.log("review saved");
    //  res.send("review saved");
     req.flash("success","New Review Created");
    res.redirect(`/listing/${Listing._id}`);   
}

module.exports.destroyreview = async(req,res)=>{
    let {id,reviewId} = req.params;
    await listing.findByIdAndUpdate(id,{$pull:{review:reviewId}});
    await review.findByIdAndDelete(reviewId);
     req.flash("success","Review Deleted");
    res.redirect(`/listing/${id}`);
}