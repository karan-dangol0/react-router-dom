import React from 'react'
import { useNavigate } from 'react-router-dom'

const contact = () => {
  const navigate = useNavigate();
  return (
    <div>
      <h1>Contact</h1>
      <button className="bg-gray-200" onClick={()=> navigate("info")}>Info</button>
      <button onClick={()=> navigate("form")}>Form</button>
    </div>


  )
}

export default contact