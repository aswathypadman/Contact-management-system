import React, { useState } from 'react'

const ContactForm = ({addContact}) => {
    const[name,setname]=useState("");
    const[email,setemail]=useState("");
    const SubmitContact= () =>{
        if(!name||!email) return;
        addContact({name,email});
        setname("");
        setemail("");
         
        

    }
  return (
    <div>
      <div className="container">
      <h2>Contact Manager</h2>

      <div className="form">
        <input 
        type="text" 
        placeholder="Enter Name" 
        value={name}
        onChange={(e=>setname(e.target.value))}/>
        <input 
        type="email" 
        placeholder="Enter Email" 
        value={email} 
        onChange={(e)=>setemail(e.target.value)}/>
        <button onClick={SubmitContact}>Add Contact</button>
      </div>

      <div className="list">
        <h3>Contact List</h3>
      </div>
    </div>
    </div>
  )
}

export default ContactForm
