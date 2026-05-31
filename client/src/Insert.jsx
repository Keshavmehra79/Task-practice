import React from 'react'
import { useState } from 'react'
import axios from 'axios'
function Insert() {
    const [input,setInput]=useState({})

    const handleChange=(e)=>{
        let name=e.target.name;
        let value=e.target.value;
        setInput(values=>({...values,[name]:value}))
        console.log(input)
    }

    const handleSubmit=async()=>{
        let api="http://localhost:9000/student/insert"
        let response=await axios.post(api,input)
        console.log(response.data)
    }
  return (<>
  <h1>
    Hello this is insert........
    <hr />
  </h1>
    Enter name:<input type='text' name="name" placeholder='Enter name' onChange={handleChange}/><br /><br />
    Enter email:<input type='text' name="email" placeholder='Enter email'  onChange={handleChange}/><br /><br />
    Enter mobile:<input type='text' name="mobile" placeholder='Enter mobile'  onChange={handleChange}/><br /><br />
    Enter city:<input type='text' name="city" placeholder='Enter city'  onChange={handleChange}/><br /><br />
  <button onClick={handleSubmit}>Submit</button>
  </>
  )
}

export default Insert