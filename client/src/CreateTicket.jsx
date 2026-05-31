import axios from "axios";
import { useState } from "react";

function CreateTicket(){

    const [title,setTitle] = useState("");
    const [description,setDescription] = useState("");

    const createTicket = async()=>{

        await axios.post(
            "http://localhost:9000/api/tickets/create",

            {
                title,
                description
            },

            {
                headers:{
                    authorization:localStorage.getItem("token")
                }
            }
        );
        alert("Ticket Created");
        
    }
    console.log(localStorage.getItem("token"))

    return(
        <>
            <input
            type="text"
            placeholder="Title"
            onChange={(e)=>setTitle(e.target.value)}
            />

            <br/><br/>

            <textarea
            placeholder="Description"
            onChange={(e)=>setDescription(e.target.value)}
            />

            <br/><br/>

            <button onClick={createTicket}>
                Create Ticket
            </button>
        </>
    )
}

export default CreateTicket;