import React from 'react'
import styles from './ContactPage.module.css'
import FormContact from '../../components/formContact/FormContact'


const ContactPage = () => {
  return (
    <div className={styles.contact_container}>
      <div className={styles.left_side}>
        <img src="/src/assets/logo/_white_lgo.svg" alt="Logo" className="left-logo" />
      </div>
      <div className={styles.contact_form}>
        <FormContact />
      </div>
    </div>
  )
}

export default ContactPage
