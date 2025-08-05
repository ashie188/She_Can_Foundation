import express from "express";
import bodyParser from "body-parser";
import cors from "cors";
import axios from "axios";
import pg from "pg";
import dotenv from "dotenv";
dotenv.config();

const app=express();
const port=3000;
app.use(bodyParser.urlencoded({extended:true}));
app.use(bodyParser.json());
app.use(cors());

const db=new pg.Client({
  user:"postgres",
  host:"localhost",
  database:process.env.postgres_databse_name,
  password:process.env.Postgres_password,
  port:process.env.postgress_port
});
db.connect();

app.post("/database/add",async(req,res)=>{
    try{
    console.log("inside /database/add",req.body);
    const {fullName,email,phone,address,qualification,enterskillset}=req.body;
    const response=await db.query("INSERT INTO interns (fullName,email,phone,address,qualification,enterskillset) VALUES ($1, $2, $3, $4, $5, $6)",[fullName,email,phone,address,qualification,enterskillset]);
    console.log(response.rows);
    res.json("success");
    }catch(error){
        console.log("error inserting data",error);
        res.json("error")
    }
});
app.get("/database/get",async(req,res)=>{
    try{
        console.log("inside /databse/get");
        const response= await db.query("SELECT * FROM interns");
        console.log(response.rows);
        res.json(response.rows);
    }catch(error){
        console.log("error getting data",error);
        res.json("error");
    }
})
app.listen(port,()=>{
    console.log("the port is running at",port);
})