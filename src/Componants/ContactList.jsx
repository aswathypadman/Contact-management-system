import React from 'react'

const ContactList = ({contacts,deleteContact}) => {
  return (
    <div>
       {contacts.map((contact)=>(
        <div key={contact.email} className="card">
            <p>{contact.name}</p>
            <p>{contact.email}</p>
            <button onClick={()=>deleteContact(contact.email)}>Delete Contact</button>
        </div>

       ))}
    </div>
  )
}

export default ContactList
