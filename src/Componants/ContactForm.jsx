 import React, { useState } from "react";

const ContactForm = ({ addContact, contacts }) => {
  const [name, setname] = useState("");
  const [email, setemail] = useState("");
  const [error, seterror] = useState("");

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const SubmitContact = () => {

    if (!name || !email) {
      seterror("All fields are required");

      setTimeout(() => {
        seterror("");
      }, 2000);

      return;
    }

    if (!emailPattern.test(email)) {
      seterror("Invalid email format");

      setTimeout(() => {
        seterror("");
      }, 2000);

      return;
    }

    const duplicate = contacts.find(
      (contact) => contact.email === email );

    if (duplicate) {
      seterror("Email already exists");

      setTimeout(() => {
        seterror("");
      }, 2000);     
    return;}
    addContact({ name, email });

    setname("");
    setemail("");
    seterror("");
  };

  return (
    <div className="container">
      {error && <p style={{ color: "red" }}>{error}</p>}

      <h2>Contact Manager</h2>

      <div className="form">
        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setname(e.target.value)}
        />

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setemail(e.target.value)}
        />

        <button onClick={SubmitContact}>Add Contact</button>
      </div>
    </div>
  );
};

export default ContactForm;