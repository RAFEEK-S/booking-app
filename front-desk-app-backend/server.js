const express = require("express");
const app = express();
const bodyParser = require("body-parser");
const connectDB = require("./config/dbConfig")
const authRoutes = require("./routes/authRoutes")
const bookingRoutes = require("./routes/bookingRoutes")
const cors = require("cors");
require("dotenv").config();



//middleware:
app.use(cors());
app.use(bodyParser.json())
// routes:
app.use(express.json());
app.use("/api/auth",authRoutes);
app.use("/api/bookings", bookingRoutes);

// connect to DB:
connectDB();
const PORT = process.env.PORT || 5000

app.listen(PORT,() => {
    console.log(`server is running on ${PORT}`);
})