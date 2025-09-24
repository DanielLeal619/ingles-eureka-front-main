import React from 'react'
import './MethodPage.css'
import _guide from "../../assets/method/_guide_mthd.svg"
import _simple_fx from "../../assets/method/_simple_fx_mthd.svg"
import _speaking from "../../assets/method/_speaking_mthd.svg"
import _strctr from "../../assets/method/_strctr_mthd.svg"
import _vocab from "../../assets/method/_vocab_mthd.svg"
import _xcersice from "../../assets/method/_xcersice_mthd.svg"
import AOS from 'aos';
import 'aos/dist/aos.css';
import { useEffect } from 'react';





const MethodPage = () => {

    useEffect(() => {
        AOS.init();
    }, []);

    return (
        <div className='method_container'>
            <div className="title-container">
                <h1 className="main-title">¿Cómo funciona Inglés Eureka?</h1>
            </div>
            <div className="title-text-container" data-aos="flip-left" data-aos-duration="1000">
                <h2 className="title">Metodo</h2>
                <p className="text">El propósito del método “Eureka”, es guiar paso a paso al alumno, en la creación de frases en Inglés, comenzando desde la más simple hasta la más compleja, utilizando palabras que se agrupan en base al uso que tienen.

                    El material creado, muestra en forma simple y efectiva, las estructuras esenciales del idioma Inglés, NO busca en este momento enseñar vocabulario, ni temas de Inglés avanzado” (el famoso “Inglés avanzado” es la forma en la cual se conoce a: modismos, vocablos de Inglés arcaico, refranes, expresiones adverbiales, tópicos por área de trabajo, slang del Inglés, polisemia, palabras cognantes, usos y costumbres al utilizar el Idioma Inglés, palabras parónimas).</p>
            </div>


            <div className="container">
                <div className="row method_items">
                    <div className="col-md-6 col-sm-12 item" data-aos="fade-right" data-aos-duration="1000">
                        <div className="method">
                            <img src={_guide} alt="Imagen" className="img-method" />
                            <h2 className="title">Guíar</h2>
                            <p className="text">El propósito del método “Eureka”, es guiar paso a paso al alumno, en la creación de frases en Inglés, comenzando desde la más simple hasta la más compleja, utilizando palabras que se agrupan en base al uso que tienen.</p>
                        </div>
                    </div>
                    <div className="col-md-6 item" data-aos="fade-left" data-aos-duration="1000">
                        <div className="method">
                            <img src={_simple_fx} alt="Imagen" className="img-method" />
                            <h2 className="title">Simple y Efectivo</h2>
                            <p className="text">El material creado, muestra en forma simple y efectiva, las estructuras esenciales del idioma Inglés, NO busca en este momento enseñar vocabulario, ni temas de Inglés avanzado”.</p>
                        </div>
                    </div>
                    <div className="col-md-6 col-sm-12 item" data-aos="fade-right" data-aos-duration="1000">
                        <div className="method">
                            <img src={_strctr} alt="Imagen" className="img-method" />
                            <h2 className="title">Estructuración</h2>
                            <p className="text">Se trabaja en la estructuración del idioma, el alumno dedicará su tiempo en comprender y hacer las estructuras esenciales, las cuales a su vez son complementadas por vocabulario.</p>
                        </div>
                    </div>
                    <div className="col-md-6 item" data-aos="fade-left" data-aos-duration="1000">
                        <div className="method">
                            <img src={_vocab} alt="Imagen" className="img-method" />
                            <h2 className="title">Vocabulario</h2>
                            <p className="text">La propuesta de éste método es la siguiente: mostrar cómo usar las 361 palabras del núcleo esencial, crear con estas todas las estructuras verbales del idioma Inglés.</p>
                        </div>
                    </div>
                    <div className="col-md-6 col-sm-12 item" data-aos="fade-right" data-aos-duration="1000">
                        <div className="method">
                            <img src={_xcersice} alt="Imagen" className="img-method" />
                            <h2 className="title">Ejercicios</h2>
                            <p className="text">Se solicita al alumno que los haga en su totalidad y por escrito. Esto debido a que los programas de estudio actuales, NO exigen que el alumno haga dicha actividad; además de esto, los pocos ejercicios por escrito que existen, solamente piden que se llenen espacios vacíos en una frase. Los ejercicios propuestos, están creados para que el alumno avance paso a paso, usando solamente los conocimientos explicados en los temas correspondientes del libro de texto.</p>
                        </div>
                    </div>
                   
                    <div className="col-md-6 item" data-aos="fade-left" data-aos-duration="1000">
                        <div className="method">
                            <img src={_speaking} alt="Imagen" className="img-method" />
                            <h2 className="title">Pronunciación</h2>
                            <p className="text">En este material, se muestra la forma de pronunciar todas las palabras del Inglés, partiendo desde la forma escrita que tenga cada una de las mismas. Cada tema se desarrolla en base a la forma en que se aglutinan las letras, y la forma en que se pronuncian ciertos grupos de ellas.</p>

                        </div>

                    </div>

                </div>

            </div>

            <div className="method_footer">
                <h3 className="method_footer_title">Modo de uso</h3>
                <p className="method_footer_text">Se recomienda que sea 1 hora al día. El alumno debe leer el tema correspondiente, y efectuar por escrito los ejercicios solicitados.

                    Beneficios que obtiene al usar este método:

                    El alumno aprende a crear las estructuras esenciales del idioma Inglés, iniciando con la más simple, hasta llegar a las más complejas.El aprendizaje, solamente requiere de disciplina para efectuar el estudio, tanto en la cantidad de tiempo dedicado, como en la cantidad de ejercicios a efectuar.Los conocimientos que se mencionan en este método, no se contraponen con los temas o conocimientos impartidos en otros cursos; toda la información que usted conozca en este curso, reafirma los conocimientos adquiridos en cualquier escuela o curso de Inglés.Una vez concluido el curso, el alumno dominará más del 95% de la estructuración del idioma Inglés.Si la persona que lea este libro ya domina el idioma, es los temas que se explican comprenderá el porqué de lo que ya sabe, y reafirmará muchos conocimientos.</p>
            </div>

        </div >

    )
}

export default MethodPage
