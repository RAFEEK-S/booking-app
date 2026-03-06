import React, { useState } from 'react'
import "../App.css";
import api from "../api/axiosConfig"
function Booking() {

  const [customerName,setCustomerName] = useState("");
  const [service,setService] = useState("");
  const [date,setDate] = useState("");
  const [message,setMessage] = useState("")

  const handleBooking = async (e) => {
        e.preventDefault();
      try{
           const response = await api.post("/bookings/book",{
          customerName,
          service,
          date,
        })
        
       setMessage(response.data.message)
      }catch (error) {
        if (error.response && error.response.data) {
            setMessage(error.response.data.message);
        } else {
            setMessage("Booking failed please try again");
        }
    }
       
  }
  return (
    <div className="section-login">
        
      <form onSubmit={handleBooking}>
        <h1>BOOKING:</h1>
        <input
          type="text"
          className="input-email"
          value={customerName}
          placeholder="Customer Name"
          onChange={(e) => setCustomerName(e.target.value)}
        />

        <input
          type="text"
          className="input-password"
          value={service}
          placeholder="Service"
           onChange={(e) => setService(e.target.value)}
        />
        <input
          type="date"
          className="input-password"
          value={date}
          placeholder="Date"
           onChange={(e) => setDate(e.target.value)}
        />

        <button type="submit">BOOKING</button>
        {message && <p style={{color:"green"}}>{message}</p>}
      </form>
    </div>
  )
}

export default Booking;