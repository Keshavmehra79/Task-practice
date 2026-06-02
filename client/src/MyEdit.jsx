import React from 'react'
import { useState,useEffect } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
function MyEdit() {
    const [input, setInput] = useState({})
    const {id}=useParams();
    const loaddata = async () => {
        const response = await axios.get(`http://localhost:9000/student/myedit/?id=${id}`)
        setInput(response.data)

    }


    useEffect(() => {
        loaddata()
    })

    const handleChange = (e) => {
        let name = e.target.name;
        let value = e.target.value;
        setInput(values => ({ ...values, [name]: value }))
        console.log(input)
    }

    const handleSubmit = async () => {
        let api = "http://localhost:9000/student/insert"
        let response = await axios.post(api, input)
        console.log(response.data)
    }
    return (<>
        <h1>Myedit</h1>
        <hr />
        Enter name:<input type='text' name="name" value={input.name} placeholder='Enter name' onChange={handleChange} /><br /><br />
        Enter email:<input type='text' name="email" value={input.email} placeholder='Enter email' onChange={handleChange} /><br /><br />
        Enter mobile:<input type='text' name="mobile" value={input.mobile} placeholder='Enter mobile' onChange={handleChange} /><br /><br />
        Enter city:<input type='text' name="city" value={input.city} placeholder='Enter city' onChange={handleChange} /><br /><br />
        <button onClick={handleSubmit} >Update</button>
    </>
    )
}

export default MyEdit