
import styles from '../page.module.css'

const page = ({contact,deleteContact,updateContact}) => {
  console.log("page",contact)

  
 
  return (

    <li className={styles.contactitem}>
      <span className={styles.name}>{contact.name}</span>
      <span className={styles.name}>{contact.phonenumber}</span>
      <span className={styles.name}>{contact.country}</span>
      <div className={styles.forbuttons}>
     <button type="button" className={styles.button} onClick={()=>deleteContact(contact.id)} >Delete contact</button>
      <button type="button" className={styles.button} onClick={()=> updateContact(contact.id)}>Update contact </button>
    </div>

    </li>

   
  )
}

export default page