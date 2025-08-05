import React from "react";
import { useNavigate } from "react-router-dom";

export default function Footer(){
    const navigate=useNavigate();

    function handelhomeclick(){
        navigate("/")
    }
    function handelRegisterclick(){
        navigate("/Register")
    }
    function handelAdminclick(){
        navigate("/Admin")
    }
    return(
        <div className="footerdiv">
        <div className="footerbottomdiv">
            <h6 onClick={handelhomeclick}>Home</h6>
            <h6 onClick={handelRegisterclick}>Register</h6>
            <h6 onClick={handelAdminclick}>Admin</h6>
        </div>
        <h3 className="footerdivheadline" style={{color:  "pink"}}>© 2025 She Can Foundation</h3>
        </div>
    );
}