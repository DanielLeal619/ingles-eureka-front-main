import React from 'react'
import './LessonsComponents.css'

const LessonsComponents = ({ title, description }) => {
    return (
        <div className='lesson_container'>
            <h3 className='lesson_title'>{title}</h3>
            <p className='lesson_description'>{description}</p>
        </div>
    )
}

export default LessonsComponents
