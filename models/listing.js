const mongoose = require("mongoose");
const { listingSchema } = require("../schema");
const schema = mongoose.Schema;
const Review = require("./review");
const listingschema =new schema({
    title:{type:String,required:true},
    description:{type:String},
    image:{
        url : String,
    filename:String
    },
    // {type:String,
    //  default:"https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8aG90ZWxzfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
    // set:(v)=>v === ""?"https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8aG90ZWxzfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60":v,}
    price:Number,
    location:String,
    country:String,
    review:[{
        type:schema.Types.ObjectId,
        ref:"Review"
    }],
    owner:{
        type:schema.Types.ObjectId,
        ref:"User"
    },
    category:{
        type:String,
        enum:["Mountain","Rooms","Castle","Farms"]
    },
})
listingschema.post("findOneAndDelete",async (listing)=>{
    if(listing){
        await Review.deleteMany({_id:{$in:listing.review}})
    }
})
const listing = mongoose.model("Listing",listingschema);
module.exports = listing;