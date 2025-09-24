import React from 'react'
import LessonsComponents from '../../components/lessons/LessonsComponents';
import './LessonsPage.css'

const LessonsPage = () => {

  const lessons = [
    { id: 1, title: 'Artículos', description: '¿Qué son los artículos? Aprende a usarlos en esta lección' },
    { id: 2, title: 'Pronombres', description: '¿Qué son los pronombres? Aprende a usarlos en esta lección' },
    { id: 3, title: 'Preposiciones', description: '¿Qué son las preposiciones? Aprende a usarlos en esta lección' },
    { id: 4, title: 'Adjetivos', description: '¿Qué son los adjetivos? Aprende a usarlos en esta lección' },
    { id: 5, title: 'Adverbios', description: '¿Qué son los adverbios? Aprende a usarlos en esta lección' },
    { id: 6, title: 'Examen', description: 'Pon a prueba tus conocimientos' },
  ];

  return (
    <div className='lessons_page'>
      <h1 className='lessons_title'>Lecciones</h1>
      <div className='lessons_components'>
        {lessons.map(lessons => (
          <LessonsComponents
            key={lessons.id}
            title={lessons.title}
            description={lessons.description}
          />
        ))}
      </div>
    </div>
  )
}

export default LessonsPage
