import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
function Display() {
    const [Data,setMyData]=useState([])
    const navigate=useNavigate();


const loaddata=async()=>{
    const response=await axios.get("http://localhost:9000/student/display")
   setMyData(response.data)
}

useEffect(()=>{
    loaddata()
})
  return (<>
  <h1>Data Display here</h1>
  <hr />

    <table border={1}>
        <thead>
        <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Mobile</th>
            <th>City</th>
            <th>Edit</th>
            <th>Delete</th>
        </tr></thead>
        <tbody>
           {Data.map((key)=>{
            return(
                <tr>
                    <td>{key.name}</td>
                    <td>{key.email}</td>
                    <td>{key.mobile}</td>
                    <td>{key.city}</td>
                    <td>
                        <button onClick={()=>{navigate(`/myedit/${key._id}`)}}>Edit</button>
                    </td>
                    <td>
                        <button>Delete</button>
                    </td>
                </tr>
            )
           })}
        </tbody>
    </table>
  </>
  )
}

export default Display