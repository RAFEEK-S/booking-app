import "./App.css";
import Booking from "./components/Booking";
import Login from "./components/Login";
import {BrowserRouter as Router,Routes,Route} from "react-router-dom";

function App() {
  return (
    <Router>
      <Routes>
      <Route path="/" element={<Login/>}></Route>
      <Route path="/booking" element={<Booking/>}></Route>
      </Routes>
      </Router>
   
  );
}

export default App;
