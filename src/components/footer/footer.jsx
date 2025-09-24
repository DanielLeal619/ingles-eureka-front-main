import { Link } from 'react-router-dom';
import './Footer.css'

const Footer = () => {
    return (
        <div className='footer'>
            <div className='footer_img'>
                <img className='footer_logo' src='/logo/_original_lgo.svg' alt="Logo" />
                <div>
                    <p><br />Básado en los libros de <br /> "Inglés Eureka" <br /><br /> Método de aprendizaje basado en el "Método Eureka"</p>
                </div>
            </div>
            <div className='footer_website'>
                <h3>Website</h3>
                <ul>
                    <li><Link to='/' className='link'>Inicio</Link></li>
                    <li><Link to='/contact' className='link'>Contáctanos</Link></li>
                    <li><Link to='/ebook' className='link'>Ebook</Link></li>
                    <li><Link to='/terms-conditions' className='link'>Terminos & Condiciones</Link></li>
                    <li><Link to='/privacy-policy' className='link'>Políticas de Privacidad</Link></li>
                </ul>
            </div>
            <div className='footer_members'>
                <h3>Miembros</h3>
                <ul>
                    <li><Link to='/login' className='link'>Inicia Sesión</Link></li>
                    <li><Link to='/register' className='link'>Registrate</Link></li>
                    <li><Link to='/user' className='link'>Cuenta de usuario</Link></li>
                </ul>
            </div>
        </div>
    )
}

export default Footer;