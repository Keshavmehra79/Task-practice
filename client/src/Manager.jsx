import axios from "axios";
import { useEffect, useState } from "react";

function Manager(){

    const [tickets,setTickets] = useState([]);

    useEffect(()=>{

        fetchTickets();

    },[]);

    const fetchTickets = async()=>{

        const res = await axios.get(
            "http://localhost:9000/api/tickets/all",
            {
                headers:{
                    authorization:localStorage.getItem("token")
                }
            }
        );

        setTickets(res.data);
    }

    const updateStatus = async(id,status)=>{

        await axios.put(
            `http://localhost:9000/api/tickets/update/${id}`,
            {status},
            {
                headers:{
                    authorization:localStorage.getItem("token")
                }
            }
        );

        fetchTickets();
    }

    return(
        <>
        <h2>All Tickets</h2>

        {
            tickets.map((item)=>(
                <div key={item._id}>
                    <h3>{item.title}</h3>

                    <p>{item.description}</p>

                    <p>Status : {item.status}</p>

                    <button
                    onClick={()=>updateStatus(item._id,"Resolved")}
                    >
                        Resolve
                    </button>

                    <hr/>
                </div>
            ))
        }
        </>
    )
}

export default Manager;