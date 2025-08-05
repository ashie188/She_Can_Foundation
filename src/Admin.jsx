import React,{useState,useEffect} from "react";
import axios from "axios";
import Intern from "./Intern";
import Footer from "./Footer";

export default function Admin(){
    const [data,setdata]=useState([]);

    useEffect(()=>{
        async function fetch(){
            try{
                console.log("calling backend to fetch data")
                const result=await axios.get("http://localhost:3000/database/get");
                setdata(result.data);
            }catch(error){
                console.log("error fetching data",error);
            }
        }
        fetch();
    },[]);
    return(
        <div>
            <h1 className="footerdivheadline" style={{textAlign:"center"}}>List of Applicants</h1>
            {data && data.map((item,index)=>{return(
                <Intern key={index} item={item}/>
            );
            })}
            <Footer/>
        </div>
    );
}