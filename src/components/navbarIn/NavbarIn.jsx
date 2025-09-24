import React, { useContext, useState } from 'react';
import './NavbarIn.css';
import { Link, Navigate } from 'react-router-dom';
import _white_lgo from '../../assets/logo/_white_lgo.svg';
import userIcon from '../../assets/icons/user-icon.svg';
import UserMenu from './userMenu/UserMenu';
import { UserContext } from '../../hooks/UserContext';

const Navbar = () => {
    const [openMenu, setOpenMenu] = useState(false);
    const [handleMenuUser, setHandleMenuUser] = useState(false)

    const { user, setUser } = useContext(UserContext);

    const toggleMenu = () => {
        setOpenMenu(!openMenu);
    };

    const toggleUserMenu = () => {
        setHandleMenuUser(!handleMenuUser);
    };

    const toggleLogOut = () => {
        setUser(null);
        localStorage.removeItem('token');
        Navigate('/');
    };

    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
            <div className="container-fluid">
                <Link className="navbar-brand navbar_img" to="/">
                    <img src={_white_lgo} alt="Logo" className="logo" />
                </Link>
                <button
                    className="navbar-toggler"
                    type="button"
                    onClick={toggleMenu}
                >
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div
                    className={`collapse navbar-collapse ${openMenu ? 'show' : ''
                        }`}
                >

                    <ul className="navbar-nav me-auto mb-2 mb-lg-0 navbar_list">
                        <li className="nav-item">
                            <Link className="nav-link" to="/">
                                Eureka
                            </Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" to="/method">
                                Método
                            </Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" to="/contact">
                                Contáctanos
                            </Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" to="/lessons">
                                Lecciones
                            </Link>
                        </li>
                    </ul>
                    <div className='nav-item user_icon'>
                        <img src={userIcon} alt="userIcon" onClick={toggleUserMenu} />
                    </div>
                    <div className='nav_usermenu'>
                        <Link className='usermenu_item' to='/user-profile'>Perfil del Usuario</Link>
                        <label onClick={toggleLogOut} className='usermenu_item'>Cerrar Sesión</label>
                    </div>
                </div>
            </div>
            <UserMenu
                visible={handleMenuUser}
            />
        </nav>
    );
};

export default Navbar;
