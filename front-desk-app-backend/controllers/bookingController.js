const Booking = require("../models/Booking");
const mailer = require("../config/mailer");
require("dotenv").config();


const createBooking = async (req,res) => {
    try{
        const {customerName,service,date} = req.body;
        const existingBooking = await Booking.findOne({
            createdBy: req.user.userId
        });

        if (existingBooking) {
            return res.status(400).json({
                message: "Booking already exists for this user"
            })
        }
        await Booking.create({
            customerName,
            service,
            date,
            createdBy:req.user.userId,

        })

        // send a email notification to the admin:

        if(!req.user.email){
            return res.status(400).json({error:"email not found"})
        }
        await mailer.sendMail({
            from:process.env.SMTP_USER,
            to:req.user.email,
            subject:"New Booking confirmation",
            text:`A new has been created by ${req.user.customerName} for ${service} on ${date}. `,
        });
        res.status(201).json({message:"Booking created successfully"});
    }catch(error){
        console.log(error.message);
        res.status(500).json({error:"Email not found"})
    }
}
module.exports = {
    createBooking,
}