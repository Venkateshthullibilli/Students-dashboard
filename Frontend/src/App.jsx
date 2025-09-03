import React from "react";
import Login from "./Pages/Login/Login";
import Signup from "./Pages/Signup/Signup";
import Navbar from "./components/Navbar/Navbar";
import { Route, Routes, useLocation } from "react-router-dom";
import MarkAttendence from "./Pages/MarkAttendence/MarkAttendence";
import AttendenceSummary from "./Pages/AttendenceSummary/AttendenceSummary";

const App = () => {
  const location = useLocation();
  const showNavbar =
    location.pathname !== "/" && location.pathname !== "/signup";

  return (
    <>
      {showNavbar && <Navbar />}
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/attendence" element={<MarkAttendence />} />
        <Route path="/summary" element={<AttendenceSummary />} />
      </Routes>
    </>
  );
};
export default App;
