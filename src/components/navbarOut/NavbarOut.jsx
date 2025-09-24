import React, { useState } from 'react';
import './NavbarOut.css';
import { Link } from 'react-router-dom';
import _white_lgo from '../../assets/logo/_white_lgo.svg';

const Navbar = () => {
    const [openMenu, setOpenMenu] = useState(false);

    const toggleMenu = () => {
        setOpenMenu(!openMenu);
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
                            <Link className="nav-link" to="/register">
                                Regístrate
                            </Link>
                        </li>
                        <li className="nav-item nav-login">
                            <Link className="nav-link" to="/login">
                                Inicia Sesión
                            </Link>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;

