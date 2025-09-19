"use client";

import Image from "next/image";
import styles from "../page.module.css";
import Page from "./page";

import {useState,useEffect} from "react";

export default  function Home({data}) {
  const ServerData=data


  const [contacts,setContacts]=useState(ServerData); 
  console.log("contacts",contacts)
console.log("serverdata",data)
    
  const [name,setName]=useState('');
  const [phonenumber,setPhonenumber]=useState('');
  const [country,setCountry]=useState('');

const fetchContacts=async()=>{
    const res=await fetch('/api/contactsdata',{
      method:"GET",
      headers:{
        'Content-Type':'application/json'
      }
    
    })

    const data=await res.json();
 

    if (data.contacts.length>0){
          setContacts(data.contacts);
    }
    else{
          setContacts([])

    }



  }

useEffect(()=>{
  fetchContacts()
 
},[])
  
  const addContact=async(e)=>{
   

    if (name===""|| phonenumber==="" || country===""){
      alert("Please fill all the fields");
      return;
    }
    else{



    const res=await fetch('/api/contactsdata',{
      method:"POST",
      headers:{
        "Content-Type":'application/json'
      },
      body:JSON.stringify({name,phonenumber,country})
    }) 

      const data=await res.json();

      console.log("data",data)
    
      
      setName('');
  setPhonenumber('')
  setCountry('')
      fetchContacts()
      
      
      

    }
   


  }


 const updateContact = async (id) => {
  

  // Prepare an empty update object
  let updateData = {};

  // Add only non-empty fields to updateData
  if (id!==undefined){
      updateData.id=id
  }
  if (name !== '') {
    updateData.name = name;
  }
  if (phonenumber !== '') {
    updateData.phonenumber = phonenumber;
  }
  if (country !== '') {
    updateData.country = country;
  }

  // If no fields to update, inform user or exit
  if (Object.keys(updateData).length === 0) {
    alert("Please enter at least one field to update.");
    return;
  }

  // Send update with partial fields
  const resp = await fetch("/api/contactsdata", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(updateData),
  });

  const result = await resp.json();
  fetchContacts()
  setName('')
  setPhonenumber('')
  setCountry('')

  
  // Handle result (refresh list, notify success, etc.)
};

const deleteContact=async (id)=>{
  console.log("delete button")
    
   try{
     const res=await fetch("/api/contactsdata",{
      method:"DELETE",
      headers:{
        "Content-Type":"application/json"
      },
      body:JSON.stringify({id:id})
    })
    
    fetchContacts()

   }
   catch(error){
    console.log(error.message)
   }
   

  }
  console.log("map",contacts)
  return (
    <div className={styles.page}>
      <h1 className={styles.name}>Welcome to Contact Management App</h1>
      
     
         <div className={styles.contactscontainer}>
    <h1> Your Contacts!</h1>
     
     <div className={styles.form}>
      <input type="text" value={name} placeholder="Enter Name" className={styles.input} onChange={(e)=>setName(e.target.value)} required/>
      <input type="number" value={phonenumber} placeholder="Enter Phone Number" className={styles.input} onChange={(e)=>setPhonenumber(e.target.value)} required/>
      <input type="text" value={country} placeholder="Enter Country" className={styles.input} onChange={(e)=>setCountry(e.target.value)} required/>
      <button type="button" className={styles.button} onClick={addContact}>Add Contact</button>

     </div>
     
    <ul className={styles.ul}>
        {
          contacts.map((contact)=>{
            return  (
              <Page key={contact.id} contact={contact} deleteContact={deleteContact} updateContact={updateContact}/>
            )
          })
       }
     </ul>
    </div>
    


    </div>
  );
}
