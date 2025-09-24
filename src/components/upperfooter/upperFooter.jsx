import React from 'react';
import './upperFooter.css'
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { useEffect } from 'react';

const TituloYBoton = () => {

    useEffect(() => {
        AOS.init();
    }, []);

    return (
        <div className="text-center upper-footer bg-opt-4">
            <div data-aos="zoom-in">
                <h2>Empieza ahora y di ¡Eureka!</h2>
                <p>Aquí te explicamos el novedoso método "EUREKA"</p>
                <Link to='/method'>
                    <button className="btn btn-secondary btn-longest" >¡MÉTODO!</button>
                </Link>
            </div>
        </div>
    );
};

export default TituloYBoton;
