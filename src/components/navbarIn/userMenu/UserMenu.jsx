import React, { useContext } from 'react'
import './UserMenu.css'
import { UserContext } from '../../../hooks/UserContext'
import { Link, Navigate } from 'react-router-dom';


const UserMenu = ({ visible }) => {


    const { user, setUser } = useContext(UserContext);

    const toggleLogOut = () => {
        setUser(null);
        localStorage.removeItem('token');
        Navigate('/');
    };

    return (

        <div className='usermenu_container'>
            <div className={`usermenu_content ${visible ? 'show' : 'hidden'}`}>
                <div className='usermenu_img'>
                    <img src="./logo/_original_short_lgo.svg" alt="" />
                </div>
                <ul>
                    <Link className='usermenu_item' to='/user-profile'>Perfil del Usuario</Link>
                    <li onClick={toggleLogOut} className='usermenu_item'>Cerrar Sesión</li>
                </ul>
            </div>
        </div>
    )
}

export default UserMenu
