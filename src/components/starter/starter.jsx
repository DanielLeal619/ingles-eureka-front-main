import React from 'react';
import './starter.css';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { useEffect } from 'react';

import _translate_img from "../../assets/character/_hello_char.svg"
import { Link } from 'react-router-dom';

const Starter = () => {

    useEffect(() => {
        AOS.init();
    }, []);

    return (
        <div className="starter">
            <div className='starter_content'>
                <div className="starter_img" data-aos="zoom-out-right" data-aos-duration="1000">
                    <img src={_translate_img} alt="Imagen" className="column-image" />
                </div>
                <div className="starter_intro" data-aos="zoom-out-left" data-aos-duration="1000">
                    <h1>¡Eureka!</h1>
                    <p>
                        ¡No esperes más! <br /> Con el método "EUREKA" aprenderás lo necesario en pocos meses <br /> Registrate para empezar con tus estudios
                    </p>
                    <Link to='/register'>
                        <button type="button" className="btn btn-primary">¡Registrate ya!</button>
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Starter;


