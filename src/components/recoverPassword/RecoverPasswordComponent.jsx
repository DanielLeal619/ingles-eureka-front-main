import { useState } from 'react'
import './RecoverPasswordComponent.css'

const RecoverPasswordComponent = () => {

  const [changeDisplay, setChangeDisplay] = useState(true);

  const handleRecover = () => {
    setChangeDisplay(false)
  };

  return (
    <div className='pass_component'>
      <div className={changeDisplay === true ? 'pass_initial' : 'pass_initial_inactive'}>
        <div className='pass_title'>
          <h2>Cambia tu contraseña</h2>
          <p>Introduce tu correo electrónico para cambiar tu contraseña</p>
        </div>
        <div className='pass_input'>
          <input type="text" placeholder='Correo electrónico' />
        </div>
        <div className='pass_btn' >
          <button onClick={handleRecover}>Enviar</button>
        </div>
      </div>
        <div className={changeDisplay === false ? 'pass_code_active' : 'pass_code'}>
          <div className='pass_title_2'>
            <h2>Introduce el código</h2>
            <p>Se ha enviado un código a tu correo electrónico</p>
          </div>
          <div className='pass_input'>
            <input type="text" placeholder='Código' />
          </div>
          <div className='pass_btn' >
            <button>Enviar</button>
          </div>
        </div>
    </div>
  )
}

export default RecoverPasswordComponent
