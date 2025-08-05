import React from "react";
import {useNavigate} from "react-router-dom";
import Footer from "./Footer";

export default function Home(){
    const navigate=useNavigate();

    function handelvolunterclick(){
        navigate("/Register");
    }

    function handelapplicantsclick(){
        navigate("/Admin");
    }
  return(
    <div>
        <hr/>
        <div className="ngoimg">
            <h1 className="ngoimgtext">Welcome to she can foundation</h1>
            <h4 className="ngosecondtext">She Can. She Will. She Must</h4>
        </div>
       <div className="threedivclass row g-4 py-5 row-cols-1 row-cols-lg-3">
    {/* Registration Feature */}
    <div className="override feature col">
        <div className="override feature-icon d-inline-flex align-items-center justify-content-center text-bg-primary bg-gradient fs-2 mb-3">
        {/* Replace with icon or emoji */}
        <span role="img" aria-label="register">📝</span>   
        </div>
        <h3 className="fs-2 text-body-emphasis">Become a Volunteer</h3>
        <p>Join She Can Foundation as a volunteer and help us empower communities through education, awareness, and action. Make a real impact today.</p>
        <a onClick={handelvolunterclick} className="icon-link">
        Register Now →
        </a>
    </div>

    {/* Internships Feature */}
    <div className="override feature col">
        <div className="feature-icon d-inline-flex align-items-center justify-content-center text-bg-primary bg-gradient fs-2 mb-3">
        <span role="img" aria-label="intern">💼</span>
        </div>
        <h3 className="fs-2 text-body-emphasis">Apply for Internship</h3>
        <p>Gain hands-on experience by interning with our mission-driven team. We offer meaningful roles in social media, outreach, design, and more.</p>
        <a onClick={handelvolunterclick} href="#register" className="icon-link">
        Apply Now →
        </a>
    </div>

    {/* Admin Dashboard Feature */}
    <div className="override feature col">
        <div className="feature-icon d-inline-flex align-items-center justify-content-center text-bg-primary bg-gradient fs-2 mb-3">
        <span role="img" aria-label="admin">🧑‍💻</span>
        </div>
        <h3 className="fs-2 text-body-emphasis">Admin Dashboard</h3>
        <p>Track applications in real time. The admin dashboard allows for easy viewing and management of all intern and volunteer submissions.</p>
        <a onClick={handelapplicantsclick} href="#admin" className="icon-link">
        View Applicants →
        </a>
    </div>

    </div>
    <hr/>
        <div className="floatdiv">
            <img className="floatimg" style={{float:"left"}} src="./ngoimg2.png" rel="ngoimg2" height="280px" width="500px"/>
            <img className="floatimg" style={{float:"right"}} src="./ngoimg3.png" rel="ngoimg2"height="280px" width="500px"/>
            <p className="floattext">She Can Foundation is a non-profit organization dedicated to empowering underprivileged women and youth through education, skill development, and community support. We believe that everyone deserves the opportunity to lead a dignified, independent life — and we work tirelessly to make that a reality.
                Our mission is to bridge the gap between potential and opportunity, especially for those who have been marginalized by society. We focus on holistic development by nurturing both skills and confidence, helping individuals realize their self-worth and build a sustainable future for themselves and their families.
                We conduct a wide range of programs — from digital literacy, spoken English, and vocational training to mental health awareness, personality development, and financial independence workshops. Every initiative is designed to break barriers and foster a sense of self-reliance.
                We also provide career guidance, entrepreneurship support, and mentorship programs, enabling our beneficiaries to either find employment or create job opportunities for others. Through community engagement and outreach, we address root causes of poverty, inequality, and social exclusion.
                At She Can Foundation, we believe in creating not just change — but a movement. A movement where every girl learns to dream fearlessly, every woman reclaims her voice, and every youth sees a path forward. Our impact grows stronger every day thanks to the passion of our volunteers, the dedication of our team, and the resilience of those we serve.
                Together, we are building a society where women lead, youth rise, and no dream is too far-fetched. Because when she can, the world becomes a better place for all.
            </p>
        </div>
        <Footer/>
    </div>
  );
}