import React, { useRef, useState } from 'react'
import './FormContact.css'

const FormContact = () => {

  const formRef = useRef();
  const [buttonText, setButtonText] = useState('Enviar mensaje');

  const handleSubmit = (event) => {
    event.preventDefault();
    setButtonText('Enviando');

    const serviceID = 'default_service';
    const templateID = 'template_1qkx6tl';

    emailjs.sendForm(serviceID, templateID, formRef.current)
      .then(() => {
        setButtonText('Email Enviado');
      }, (err) => {
        setButtonText('Email Enviado');
        alert(JSON.stringify(err));
      });
  };

  return (
    <div className='form_container'>
      <div className='contact_title'>
        <h3>Contáctanos</h3>
        <p>Para dudas y aclaraciones no dudes en contactar con Inglés Eureka</p>

        <form ref={formRef} id="form" onSubmit={handleSubmit}>
          <div className="field contact_name">
            <label htmlFor="name">Nombre</label>
            <input type="text" name="name" id="name" />
          </div>
          <div className="field contact_lastname">
            <label htmlFor="lastname">Apellido</label>
            <input type="text" name="lastname" id="lastname" />
          </div>
          <div className="field contact_email">
            <label htmlFor="email">Email</label>
            <input type="text" name="email" id="email" />
          </div>
          <div className="field contact_msg">
            <label htmlFor="message">Mensaje</label>
            <textarea type="text" name="message" id="message" />
          </div>
          <input className='form_button' type="submit" id="button" value={buttonText} />
        </form>

        <div className='form_media'>
          <div>
            <h5>Teléfono</h5>
            <p>834 123 4567</p>
          </div>
          <div>
            <h5>Correo</h5>
            <p>ingleseureka@ierureka.com</p>
          </div>
          <div>
            <h5>Redes Sociales</h5>
            <div className='form_social' >
              <img src="https://upload.wikimedia.org/wikipedia/commons/b/b9/2023_Facebook_icon.svg" alt="" className='rs-logo-img' />
              <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/e/e7/Instagram_logo_2016.svg/1024px-Instagram_logo_2016.svg.png" alt="" className='rs-logo-img' />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default FormContact
