import React from "react";
import { Route,Routes,BrowserRouter } from "react-router-dom";
import Home from "./Home";
import Register from "./Register";
import Admin from "./Admin";

export default function App(){
  return(
      <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/Register" element={<Register/>}/>
        <Route path="/Admin" element={<Admin/>}/>
      </Routes>
      </BrowserRouter>

  );
}