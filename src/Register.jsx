import React,{useState} from "react";
import axios from "axios";
import Footer from "./Footer";

export default function Register() {
    const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    qualification: '',
    enterskillset: '',
  });
  const [wrongdata,setwrongdata]=useState("");
  function handleChange(event){
    const {value,name}=event.target;
    setFormData((PrevValue)=>{
        return({
            ...PrevValue,
            [name]:value
        });
    });
  }

  async function handleSubmit(){
    try{
      console.log("calling backend route");
    const result= await axios.post("http://localhost:3000/database/add",formData);
    console.log("added data sucessfully",result.data);
    if(result.data=="error"){
      setwrongdata("Please Enter Valid Details");
    }
    }catch(error){
      console.log("error fetching data");
    }
  }
  return (
    <div>
      <div className="intern-form-container">
        <h2>Intern Registration</h2>
        <form className="intern-form" onSubmit={handleSubmit}>
          <label>Full Name</label>
          <input type="text" name="fullName" required onChange={handleChange} />

          <label>Email</label>
          <input type="email" name="email" required onChange={handleChange} />

          <label>Phone Number</label>
          <input type="tel" name="phone" required onChange={handleChange} />

          <label>Address</label>
          <textarea name="address" required onChange={handleChange} />

          <label>Highest Qualification</label>
          <input type="text" name="qualification" required onChange={handleChange}/>

          <label>Enter Skillset</label>
          <input type="text" name="enterskillset" required onChange={handleChange}/>

          {wrongdata && <p style={{color:"red"}}>{wrongdata}</p>}
          <button type="submit">Submit</button>
        </form>
      </div>
      <Footer/>
    </div>
  );
}
 
