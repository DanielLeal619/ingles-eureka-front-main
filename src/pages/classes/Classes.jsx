import React, { useState } from 'react'
import './Classes.css'
import { Link } from 'react-router-dom';

import ModalDic from './components/ModalDictionary';
import ModalExample from './components/ModalExample';

import _back from '../../assets/icons/_back_black_ico.svg';
import _next from '../../assets/icons/_next_ico.svg';
import _lesson from '../../assets/icons/_lesson_ico.svg';
import _dicc from '../../assets/icons/_dicc_ico.svg';
import _example from '../../assets/icons/_example_ico.svg';
import _exercice from '../../assets/icons/_exercise_ico.svg';
import _verify from '../../assets/icons/_verify_ico.svg';
import _video from '../../assets/icons/_video_ico.svg';

const Classes = () => {

    const [modalWindow, setModalWindow] = useState('text');

    const handleText = () => {
        setModalWindow('text');
    }

    const handleVideo = () => {
        setModalWindow('video');
    }

    const handleExercise = () => {
        setModalWindow('exercise');
    }

    const [showModalDic, setShowModalDic] = useState(false);
    const [showModalExample, setShowModalExample] = useState(false);

    const handleShowModalDic = () => {
        setShowModalDic(true);
    };

    const handleCloseModalDic = () => {
        setShowModalDic(false);
    };

    const handleShowModalExample = () => {
        setShowModalExample(true);
    };

    const handleCloseModalExample = () => {
        setShowModalExample(false);
    };

    const items = [
        { label: 'am' },
        { label: 'are' },
        { label: 'is' },
        { label: 'am not' },
        { label: 'aren´t' },
        { label: 'isn´t' },
    ];

    const data = [
        { english: 'house', spanish: ['casa'] },
        { english: 'humble', spanish: ['humilde'] },
        { english: 'arrive', spanish: ['llegar'] },
        { english: 'close', spanish: ['cerca', 'cerrar'] },
        // Añade más palabras y traducciones según sea necesario
    ];


    return (
        <div className='classes bg-opt-4'>
            <div className='classes_title'>
                <h2>Verbo To Be</h2>
            </div>
            <div className="container">
                <div className="row">
                    <div className="col-1">
                        <div className='classes_btns'>
                            <button type='button' className={modalWindow === 'text' ? 'classes_btn btn btn-secondary-gradient icon-button' : 'classes_btn btn btn-primary-gradient icon-button'} onClick={handleText}> <img src={_lesson} alt="Mi Ícono" className="icon" /> Lectura</button>
                            <button type='button' className={modalWindow === 'video' ? 'classes_btn btn btn-secondary-gradient icon-button' : 'classes_btn btn btn-primary-gradient icon-button'} onClick={handleVideo}> <img src={_video} alt="Mi Ícono" className="icon" /> Video</button>
                            <button type='button' className={modalWindow === 'exercise' ? 'classes_btn btn btn-secondary-gradient icon-button' : 'classes_btn btn btn-primary-gradient icon-button'} onClick={handleExercise}> <img src={_exercice} alt="Mi Ícono" className="icon" />  Ejercicios</button>
                            <div>
                                <Link to='/' className='classes_btn btn btn-light-gradient icon-button'> <img src={_back} alt="Mi Ícono" className="icon" /> Regresar</Link>
                            </div>
                            <button className='classes_btn btn btn-secondary-gradient icon-button disabled'> <img src={_next} alt="Mi Ícono" className="icon" />Siguiente lección</button>
                        </div>
                    </div>
                    <div className="col-11">
                        <div className='classes_container'>
                            <div className={modalWindow === 'text' ? 'classes_text' : 'disable'}>
                                <p>Así como en cualquier lengua, el verbo to be es uno de los principales del inglés. Te lo puedes encontrar en casi cualquier texto y lo puedes escuchar en cualquier momento en cualquiera de sus conjugaciones y significados, por eso es muy importante usarlo bien. <br /> Y precisamente para eso está este artículo. Significado del verbo to be El verbo to be es uno de los más camaleónicos del inglés, por lo que en muchas ocasiones su significado depende del contexto en el que te lo encuentres. <br /> Sin embargo, sus significados principales son los siguientes: <br /> <span>Ser</span> <br /> He is smart = Él es inteligente <br /> <span> Estar </span> <br /> It is cold today = Hoy está haciendo frío <br /> <span> Haber </span> <br /> Is there anybody inside? = ¿Hay alguien adentro? <br /> <span> Poder (permiso)</span> <br /> Tell her she is not to open the door to strangers = Dile que no puede abrirle la puerta a extraños.</p>
                            </div>
                            <div className={modalWindow === 'video' ? 'classes_video classes_container' : 'disable'}>
                                <video controls />
                                <source src="video.mp4" type="video/mp4" />
                                <div className='classes_description'>
                                    <p>Descripción del video</p>
                                </div>
                            </div>
                            <div className={modalWindow === 'exercise' ? 'classes_exercise' : 'disable'}>
                                <h2>Ejercicios con el verbo to be en tiempo presente</h2>
                                <div className="cls_options">
                                    {items.map((item, index) => (
                                        <button className='btn btn_cls_exercise btn-warning-gradient' key={index} onClick={() => handleClick(item)}>
                                            {item.label}
                                        </button>
                                    ))}
                                </div>
                                <p>In this exercise, put the correct form of to be in presente tense.<br />
                                    1. I ___ going to the park. <br />
                                    2. Mary and Joan ____ buying fruit.<br />
                                    3.  Rose and Esther ____ good students.<br />
                                    4. ____ a good weather this Sunday.<br />
                                    5. The Lord of the Rings ____ a trilogy of movies.<br />
                                    6. Most of my records ____ in LP format.<br />
                                    7. The cat and the dog ____ in the yard.<br />
                                    8. You ____ a clever boy.<br />
                                    9. Peter ____ on the living room.<br />
                                    10. Long Beach ____ a place near the sea.</p>
                                <div className='classes_exercise_btns'>
                                    <button className='classes_btn btn btn-tertiary-gradient icon-button' onClick={handleShowModalDic}> <img src={_dicc} alt="Mi Ícono" className="icon" /> Diccionario</button>
                                    
                                    <button className='classes_btn btn btn-tertiary-gradient icon-button' onClick={handleShowModalExample}> <img src={_example} alt="Mi Ícono" className="icon" />Ejemplo</button>
                                    <button className='classes_btn btn btn-tertiary-gradient icon-button'> <img src={_verify} alt="Mi Ícono" className="icon" />Verificar respuesta</button>
                                </div>
                                <div className="classes_vocabulary">
                                    <p>Este es el contenido del modal.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* Aqui va el contenido de acuerdo al tema del diccionari como de los ejemplos */}
            <ModalDic show={showModalDic} handleClose={handleCloseModalDic}>
                <div className="two-column-list">

                    {data.map((item, index) => (
                        <div key={index} className="word-pair">
                           <div className="row">
                            <div className="col-6 diccionary-div">
                                <div className="offset-4">{item.english}</div>
                            </div>
                            <div className="col-6 diccionary-div">
                                <div className="offset-4">{item.spanish.join(', ')}</div>
                            </div>
                           </div>
                        </div>
                    ))}
                </div>
{/* 
                <div className='column left-column'>
                                <div className="list-item">{item.english}</div>
                            </div>
                            <div className="column right-column">
                                <div className="list-item">{item.spanish.join(', ')}</div>
                            </div> */}
            </ModalDic>
            <ModalExample show={showModalExample} handleClose={handleCloseModalExample}>
            <div className="cls_options">
                        {items.map((item, index) => (
                            <button className='btn btn_cls_exercise btn-warning-gradient disabled' key={index} onClick={() => handleClick(item)}>
                                {item.label}
                            </button>
                        ))}
                    </div>

                <div className="examples">
                    <p>
                        In this exercise, put the correct form of to be in presente tense.<br />
                        1. I <u className='exercise_example'><b>AM</b></u> going to the park. <br />
                        2. Mary and Joan <u className='exercise_example'><b>ARE</b></u> buying fruit.<br />
                        3.  Rose and Esther <u className='exercise_example'><b>ARE</b></u> good students.<br />
                        10. Long Beach <u className='exercise_example'><b>IS</b></u> a place near the sea.
                    </p>
                </div>
            </ModalExample>

        </div>

        
    )
}

export default Classes
