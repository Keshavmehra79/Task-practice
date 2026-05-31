import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login(){

    const nav=useNavigate();

    const [email,setEmail] = useState("");
    const [password,setPassword] = useState("");
const loginUser = async()=>{

    const res = await axios.post(
        "http://localhost:9000/api/auth/login",
        {
            email,
            password
        }
    );

    console.log(res.data);

    nav("/create-ticket")
    alert("Login Success");
}

    return(
        <>
            <input
            type="email"
            placeholder="Email"
            onChange={(e)=>setEmail(e.target.value)}
            />

            <br/><br/>

            <input
            type="password"
            placeholder="Password"
            onChange={(e)=>setPassword(e.target.value)}
            />

            <br/><br/>

            <button onClick={loginUser}>
                Login
            </button>
        </>
    )
}

export default Login;