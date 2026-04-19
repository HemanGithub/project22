const listing = require("../models/listing")
module.exports.index =async(req,res)=>{
    let alllisting =await listing.find();
    res.render("listing/index.ejs",{alllisting});
    // console.log(alllisting);
} 

module.exports.renderNewForm =(req,res)=>{
        res.render("listing/new.ejs");
}

module.exports.showlisting = async(req,res)=>{
    let {id} = req.params;
    let Listing = await listing.findById(id).populate({path:"review",populate:{path:"author"}}).populate("owner");
    if (!Listing) {
        req.flash("error","listing you requested for does not exist");
        res.redirect("/listing");
    }
    else{
        // console.log(Listing);
        res.render("listing/show",{Listing});
    }
}

module.exports.createlisting = async (req,res,next)=>{
    let url = req.file.path;
    console.log(req.body);
    console.log(req.body.category);
    let filename = req.file.filename;
    console.log(url,"..",filename);
     let newlisting = new listing(req.body.listing);
     newlisting.owner = req.user._id;
     newlisting.image ={url,filename};
     newlisting.category= req.body.listing.category;
     await newlisting.save();
     req.flash("success","New Listing Created");
    res.redirect("/listing");
}

module.exports.renderEditForm = async(req,res)=>{
      let {id} = req.params;
    let Listing = await listing.findById(id);
    if (!Listing) {
        req.flash("error","listing you requested for does not exist");
        res.redirect("/listing");
    }
    
    let orginalimageurl = Listing.image.url;
    console.log(orginalimageurl);
    orginalimageurl = orginalimageurl.replace("/upload","/upload/h_300,w_250");
    console.log(orginalimageurl);
    res.render("listing/edit.ejs", {Listing,orginalimageurl});

}

module.exports.updatelisting = async(req,res)=>{
    let {id} = req.params;
    let list = await listing.findByIdAndUpdate(id, { ...req.body.listing});
    if(typeof req.file !== "undefined"){
      let url = req.file.path;
      let filename = req.file.filename;
      list.image = {url,filename};
      await list.save();
    }
     req.flash("success","Listing Updated");
    res.redirect(`/listing/${id}`);
}

module.exports.destroyListing =async(req,res)=>{
    let { id } = req.params;
    let deletedlisting = await listing.findByIdAndDelete(id);
    req.flash("success","Listing Deleted");
    console.log(deletedlisting);
    res.redirect("/listing");
} 

module.exports.filterListing = async(req,res)=>{
    let newlisting = new listing(req.body.listing);
    if(newlisting.category = "Mountain"){
        res.render("/mountain");
    }
}