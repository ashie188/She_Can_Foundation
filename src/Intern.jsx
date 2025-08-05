import React from "react";

export default function Intern(props){
    const intern=props.item;
    return(
        <div className="user-card">
      <h2>{intern.fullname}</h2>
      <p><strong>Email:</strong> {intern.email}</p>
      <p><strong>Phone:</strong> {intern.phone}</p>
      <p><strong>Address:</strong> {intern.address}</p>
      <p><strong>Qualification:</strong> {intern.qualification}</p>
      <p><strong>Skills:</strong> {intern.enterskillset}</p>
    </div>
    );
}