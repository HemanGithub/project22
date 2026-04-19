const mongoose = require("mongoose");
const initdata = require("./data.js");
const listing = require("../models/listing.js");

async function main(){
    await mongoose.connect("mongodb://127.0.0.1:27017/wanderlust");
}
main().then(()=>{
    console.log("connected to db");
})
.catch((err)=>{
    console.log(err);
})

const initDb = async ()=>{
    await listing.deleteMany({});
    initdata.data = initdata.data.map((obj)=>({...obj,owner:"699f2f9c03a5828d6aaa1cab"}));
    await listing.insertMany(initdata.data);
    console.log("data was intialized");
}
initDb();