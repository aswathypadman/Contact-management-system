import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Wrokbook from './Wrokbook'
import ContactForm from './Componants/ContactForm'
import ContactList from './Componants/ContactList'

function App() {
   const[contacts,setContact]=useState([]);

   const addContact=(contact)=>{
    setContact([...contacts,contact])
   }
   const deleteContact=(email)=>{
    const updated=contacts.filter(c=>c.email!==email)
    setContact(updated);
    
   }

  return (
    <>
    <ContactForm addContact={addContact} contacts={contacts} />
    <ContactList contacts={contacts} deleteContact={deleteContact}/> 
  <Wrokbook/>
         
    </>
  )
}

export default App
