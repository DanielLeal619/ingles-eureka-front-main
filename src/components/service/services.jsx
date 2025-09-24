import React from 'react';
import './service.css';
import _online_cls from "../../assets/services/_cls_online_srvcs.svg"
import _xcersice from "../../assets/services/_cls_dinamics_srvcs.svg"
import _test_question from "../../assets/services/_lessons_srvcs.svg"
import _speaking_improve from "../../assets/services/_speaking_srvcs.svg"
import AOS from 'aos';
import 'aos/dist/aos.css';
import { useEffect } from 'react';


const ColumnComponent = () => {

    useEffect(() => {
        AOS.init();
    }, []);

    return (
        <div className="service-container"  data-aos="fade-up" data-aos-duration="1000">
            <div className="row">
                <div className="col-sm-6 col-md-3 img-container">
                    <img src={_online_cls} alt="Imagen" className="img-fluid small-img" />
                    <h2>Curso en línea</h2>
                    <p>Disfruta de las mejores y más eficientes clases en línea para aprender inglés de una forma fácil y divertida.</p>
                </div>
                <div className="col-sm-6 col-md-3 img-container">
                    <img src={_xcersice} alt="Imagen" className="img-fluid small-img" />
                    <h2>Ejercicios dinamicos</h2>
                    <p>Ejercicios interactivos en cada lección. Aprende a escribir y completar enunciados de manera correcta.</p>
                </div>
                <div className="col-sm-6 col-md-3 img-container">
                    <img src={_test_question} alt="Imagen" className="img-fluid small-img" />
                    <h2>Aprenda y continua</h2>
                    <p>Las lecciones cuentan con ejercicios y examanes para acreditación.</p>
                </div>
                <div className="col-sm-6 col-md-3 img-container">
                    <img src={_speaking_improve} alt="Imagen" className="img-fluid small-img" />
                    <h2>Mejora tu pronunciación</h2>
                    <p>Tenemos un innovador sistema de reconocimiento de voz que te ayudará a mejorar tu pronunciación en inglés. Ejercicios y tarjetas que te muestran de forma dinámica como pronunciar las palabras.</p>
                </div>
            </div>
        </div>
    );
};

export default ColumnComponent;
