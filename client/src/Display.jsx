import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'
import axios from 'axios'
function Display() {
    const [Data,setMyData]=useState([])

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
        </tr></thead>
        <tbody>
           {Data.map((key)=>{
            return(
                <tr>
                    <td>{key.name}</td>
                    <td>{key.email}</td>
                    <td>{key.mobile}</td>
                    <td>{key.city}</td>

                </tr>
            )
           })}
        </tbody>
    </table>
  </>
  )
}

export default Display