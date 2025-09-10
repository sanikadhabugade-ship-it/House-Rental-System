import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
//  import React, { useState } from "react";
import Layout from "./components/Layout";
import Footer from "./components/Footer";
import Signup from "./components/Login";
import Login from "./components/Signup";
import { AuthProvider, useAuth } from "./context/AuthContext";
import AdminDashboard from "./components/Admindashboard";
import Home from "./components/Home";
import AddProperty from "./components/Addproperty";
import ManageProperty from "./components/Manageproperty";
import Houses from "./components/houses";
import LandingPage from "./components/LandingPage";
import AboutUs from "./components/AboutUs";
import ServicesPage from "./components/ServicesPage";
import PopularListingPage from "./components/PopularListingPage";
import UserDashboard from "./components/UserDashboard";
import ContactUsPage from "./components/ContactUsPage";

import EnquiriesPage from "./EnquiriesPage";
import BrowseProperties from "./components/BrowseProperties";
import BookingForm from "./components/BookingForm";
import PropertyDetails from "./components/PropertyDetails";
import ManageProperties from "./components/Manageproperty";
import EditProperty from "./components/EditProperty";
import Booking from "./components/Booking";
import AboutUsFullPage from "./components/AboutUsFullPage";
import MyProfile from "./User/MyProfile";
import MyBookings from "./User/MyBookings";

import AdminBookings from "./components/AdminBooking";
import AdminMessage from "./components/AdminMessage";
import ReportsPage from "./components/ReportsPage";
import MessagesEnquiry from "./User/MessagesEnquiry";
import Payments from "./components/Payment";
import UserPayments from "./User/UserPayments";
// import Properties from "./components/Properties";
// import AdminLogin from "./components/AdminLogin";

function Dashboard() {
  const { currentUser, userRole } = useAuth();

  return (
                                
    <div>
      <h2>Welcome, {currentUser?.email}</h2>
      <p>Your role: {userRole}</p>
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* <Route path="/" element={<Layout />}> */}
          <Route path="/" element={<Home />} />
          <Route path="/Login" element={<Signup/>} />
          
          <Route path="/Signup" element={<Login/>}/>
          {/* <Route path="/Properties" element={<Properties/>}/> */}
          {/* </Route> */}
          <Route path="/" element={<Footer />}>
          <Route path="/" element={<Home />} />
          <Route path="/Login" element={<Signup/>} />
          
          <Route path="/Signup" element={<Login/>}/>
           
          </Route>
          <Route path="/AdminDashboard" element={<AdminDashboard/>}/>

          {/* <Route path="/AdminLogin" element={<AdminLogin />} /> */}
          <Route path="/Admin/Addproperty" element={<AddProperty/>}/>
          <Route path="/Admin/Manageproperty" element={<ManageProperty/>}/>
          <Route path="/houses" element={<Houses/>}/> 
          <Route path="/LandingPage" element={<LandingPage/>}/> 
          <Route path="/about" element={<AboutUsFullPage/>}/>
          <Route path="/ServicesPage" element={<ServicesPage/>}/>
          <Route path="/PopularListingPage" element={<PopularListingPage/>}/>
          <Route path="/Footer" element={<Footer/>}/>
           <Route path="/UserDashboard" element={<UserDashboard/>}/>
            <Route path="/ContactUsPage" element={<ContactUsPage/>}/>
            
            <Route path="/EnquiriesPage" element={<EnquiriesPage/>}/>
            <Route path="/BrowseProperties" element={<BrowseProperties/>}/>
            <Route path="/property/:id" element={<PropertyDetails/>}/>
            <Route path="/booking/:id" element={<BookingForm/>}/>
            <Route path="/ManageProperty" element={<ManageProperties/>}/>
            <Route path="/EditProperty/:id" element={<EditProperty/>}/>
            <Route path="/Booking" element={<Booking/>}/>
             <Route path="/MyProfile" element={<MyProfile/>}/>
             <Route path="/MyBookings" element={<MyBookings/>}/>
               <Route path="/BookingForm" element={<BookingForm/>}/>
               
               <Route path="/Dashboard" element={<Dashboard/>}/>
               <Route path="/AboutUsFullPage" element={<AboutUsFullPage/>}/>
                <Route path="/AdminBooking" element={<AdminBookings/>}/>
                <Route path="/AdminMessage" element={<AdminMessage/>}/>
                 <Route path="/ReportsPage" element={<ReportsPage/>}/>
                 <Route path="/MessagesEnquiry" element={<MessagesEnquiry/>}/>
                 <Route path="/Payment" element={<Payments/>}/>
                 <Route path="/UserPayments" element={<UserPayments/>}/>
            

        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}
   




export default App;


