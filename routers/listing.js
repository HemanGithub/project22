const express = require("express");
const router = express.Router({mergeParams:true});
const {listingSchema} = require("../schema.js");
const ExpressError= require("../utils/ExrpessError.js");
const wrapasync = require("../utils/wrapasycn.js");
const listing = require("../models/listing.js");
const {isLoggedIn,owner,listingvalidation} = require("../middleware.js");
const listingController = require("../controllers/listing.js");
const multer  = require('multer')
const {storage} =require("../cloudConfig.js");
const upload = multer({storage});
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
router
.route("/")
.get(wrapasync(listingController.index))
.post(isLoggedIn,upload.single('listing[image]'),listingvalidation,wrapasync(listingController.createlisting))
// .post(upload.single('listing[image]'),(req,res)=>{res.send(req.file)});
//index
// router.get("/",wrapasync(listingController.index))
    // async(req,res)=>{
    // let alllisting =await listing.find();
    // res.render("listing/index.ejs",{alllisting});
        // // console.log(alllisting);}

//new
router.get("/new",isLoggedIn,listingController.renderNewForm);
//     (req,res)=>{
//         res.render("listing/new.ejs");
// }

router
.route("/:id")
.get(wrapasync(listingController.showlisting))
.post(isLoggedIn,owner,upload.single("listing[image]"),listingvalidation,wrapasync(listingController.updatelisting))
.delete(isLoggedIn,owner,wrapasync(listingController.destroyListing))

//show
// router.get("/:id",wrapasync(listingController.showlisting));
//     async(req,res)=>{
//     let {id} = req.params;
//     let Listing = await listing.findById(id).populate({path:"review",populate:{path:"author"}}).populate("owner");
//     if (!Listing) {
//         req.flash("error","listing you requested for does not exist");
//         res.redirect("/listing");
//     }
//     else{
//         // console.log(Listing);
//         res.render("listing/show",{Listing});
//     }
// }
//create route
// router.post("/",isLoggedIn,listingvalidation,wrapasync(listingController.createlisting))
//     async (req,res,next)=>{
//      let newlisting = new listing(req.body.listing);
//      newlisting.owner = req.user._id;
//      await newlisting.save();
//      req.flash("success","New Listing Created");
//     res.redirect("/listing");
// }
//edit
router.get("/:id/edit",isLoggedIn,owner,wrapasync(listingController.renderEditForm))
//     async(req,res)=>{
//       let {id} = req.params;
//     let Listing = await listing.findById(id);
//     if (!Listing) {
//         req.flash("error","listing you requested for does not exist");
//         res.redirect("/listing");
//     }
//     else{
//         res.render("listing/edit.ejs",{Listing});
//     }
// }
//update
// router.post("/:id",isLoggedIn,owner,listingvalidation,wrapasync(listingController.updatelisting))
//     async(req,res)=>{
//     let {id} = req.params;
//     await listing.findByIdAndUpdate(id, { ...req.body.listing});
//      req.flash("success","Listing Updated");
//     res.redirect(`/listing/${id}`);
// }

//delete
// router.delete("/:id",isLoggedIn,owner,wrapasync(listingController.destroyListing))
//     async(req,res)=>{
//     let { id } = req.params;
//     let deletedlisting = await listing.findByIdAndDelete(id);
//     req.flash("success","Listing Deleted");
//     console.log(deletedlisting);
//     res.redirect("/listing");
// }

//filter

module.exports = router;