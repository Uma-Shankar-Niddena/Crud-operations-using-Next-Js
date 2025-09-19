

import Home from "./components/home";

export default async function Page() {
  // Server-side fetch via API
  const res = await fetch('http://localhost:3000/api/contactsdata', { cache: 'no-store' });

  const data = await res.json();
  const contacts=data.contacts
  console.log(contacts)
  console.log("data",data)

  return (
    <div>
      
       <Home data={contacts}/>
    </div>
  );
}
