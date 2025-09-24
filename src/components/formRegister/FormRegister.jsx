import { useState } from 'react';
import style from './FormRegister.module.css';

const FormRegister = () => {

    const url = 'http://localhost:3000/users/register';

    const [formData, setFormData] = useState({
        name: '',
        lastName: '',
        birthdate: '',
        email: '',
        password: '',
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };


    const handleSubmit = async (e) => {
        e.preventDefault();
        console.log('Datos enviados:', formData);


        try {
            const response = await fetch(url, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            const data = await response.json();

            if (response.ok) {
                console.log('Registro exitoso', data);

            } else {
                console.log('Error en el registro:', data.message);

            }
        } catch (error) {
            console.error('Error en el servidor:', error);

        }
    };

    return (
        <div className={style.register_container}>
            <div className={style.register_title}>
                <h3>Registro</h3>
                <p>
                    Regístrate para aprender en <br />
                    <b>¡INGLÉS EUREKA!</b>
                </p>
            </div>

            <form onSubmit={handleSubmit} className={style.form_container}>
                <div className={style.register_upper}>
                    <div className={style.register_name}>
                        <label htmlFor="firstName">
                            <h5>Nombre(s)*</h5>
                        </label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            value={formData.firstName}
                            onChange={handleChange}
                            placeholder="Escribe tu nombre(s)"
                            required
                        />
                    </div>

                    <div className={style.register_lastname}>
                        <label htmlFor="lastName">
                            <h5>Apellidos*</h5>
                        </label>
                        <input
                            type="text"
                            id="lastName"
                            name="lastName"
                            value={formData.lastName}
                            onChange={handleChange}
                            placeholder="Escribe tus apellidos"
                            required
                        />
                    </div>
                </div>

                <div className={style.register_mid}>
                    <div className={style.register_calendar}>
                        <label htmlFor="birthdate">
                            <h5>Fecha de nacimiento*</h5>
                        </label>
                        <input
                            type="date"
                            id="birthdate"
                            name="birthdate"
                            value={formData.birthdate}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className={style.register_email}>
                        <label htmlFor="email">
                            <h5>Correo electrónico*</h5>
                        </label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="Escribe tu correo electrónico"
                            required
                        />
                    </div>
                </div>

                <div className={style.register_password}>
                    <label htmlFor="password">
                        <h5>Contraseña*</h5>
                    </label>
                    <input
                        type="password"
                        id="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        placeholder="Escribe una contraseña"
                        required
                        minLength='6'
                    />
                </div>

                <div className={style.register_btn}>
                    <button type="submit" className={style.register_button}>
                        Registrarse
                    </button>
                </div>
            </form>
        </div>
    );
};

export default FormRegister;
