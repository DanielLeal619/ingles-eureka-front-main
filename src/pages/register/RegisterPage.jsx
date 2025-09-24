import './RegisterPage.css'
import FormRegister from '../../components/formRegister/FormRegister'
import useFetch from '../../hooks/useFetch'
import { useEffect } from 'react';

const RegisterPage = () => {

  return (
    <div className='register_container'>
      <div className="register_main">
        <div className="col-6 bg-opt-3 left-side register_left">
          <img src="/src/assets/logo/_white_lgo.svg" alt="Logo" className="left-logo" />
        </div>
        <div className='register_form'>
          <FormRegister />
        </div>
      </div>
    </div>
  )
}
export default RegisterPage
