const mongoose = require("mongoose");

const bookingSchema = mongoose.Schema({
    customerName:{
        type:String,
        required:true,

    },
    service:{
        type:String,
        required:true,
    },
    date:{
        type:Date,
        required:true,
    },
    createdBy:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
    },
})

const Booking = mongoose.model("Booking",bookingSchema);

module.exports = Booking;