import { useContext, useEffect, useState } from 'react'
import './UserInfo.css'
import useFetch from '../../hooks/useFetch';
import { UserContext } from '../../hooks/UserContext';

const UserInfo = () => {

  const { user, userId } = useContext(UserContext);

  const [selectedImg, setSelectedImg] = useState('./logo/_original_short_lgo.svg');
  const [isEditing, setIsEditing] = useState(false);
  const [editableData, setEditableData] = useState({});

  const url = `http://localhost:3000/users`

  const [userInfo, getUserInfo, putInfoUser] = useFetch(url);

  useEffect(() => {
    getUserInfo()
  }, []);

  const handleImg = (e) => {
    setSelectedImg(e.target.files[0])
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name == 'name') {
      const [newName, ...newLastName] = value.split(' ');
      setEditableData({
        ...editableData,
        name: newName,
        lastName: newLastName.join(' ')
      });
    } else {
      setEditableData({ ...editableData, [name]: value });
    }
  };

  const handleEdit = () => {
    setIsEditing(!isEditing);

    if (!isEditing) {
      setEditableData({
        name: userInfo[1]?.name || '',
        lastName: userInfo[1]?.lastName || '',
        email: userInfo[1]?.email || '',
        birthdate: userInfo[1]?.birthdate || '',
      });
    }
  };

  const handleSave = () => {
    if (userInfo[1].id) {
      putInfoUser(userInfo[1].id, editableData);
    }
    setIsEditing(false);
  };

  console.log(user);

  return (
    <div className='user_container'>
      <h2>Perfil del Usuario</h2>
      {userInfo.length === 0 ? (
        <p>Cargando información del usuario...</p>
      ) : (
        <div>
          <div>
            <div className='user_img'>
              <img src={selectedImg} />
              <input className='user_img_input' type='file' onChange={handleImg} />
            </div>
            <div className='user_infodata'>
              <label className='user_info'>Nombre:</label>
              <input
                type='text'
                name='name'
                value={isEditing ? `${editableData.name || ''} ${editableData.lastName || ''}` : `${userInfo[1]?.name || ''} ${userInfo[1]?.lastName || ''}`}
                disabled={!isEditing}
                onChange={handleChange}
                className='user_data'
              />
              <label className='user_info'>Correo:</label>
              <input
                type='email'
                name='email'
                value={isEditing ? editableData.email : userInfo[1].email}
                disabled={!isEditing}
                onChange={handleChange}
                className='user_data'
              />
              <label className='user_info'>Fecha de Nacimiento:</label>
              <input
                type='text'
                name='birthdate'
                value={isEditing ? editableData.birthdate : userInfo[1]?.birthdate}
                disabled={!isEditing}
                onChange={handleChange}
                className='user_data'
              />
              <label className='user_info'>Próximo corte de pago:</label>
              <input
                type='text'
                value=''
                disabled
                className='user_data'
              />
              <label className='user_info'>Último pago:</label>
              <input
                type='text'
                value=''
                disabled
                className='user_data'
              />
            </div>
          </div>
          <div className='user_footer'>
            {isEditing ? (
              <button onClick={handleSave}>Guardar Cambios</button>
            ) : (
              <button onClick={handleEdit}>Editar Información</button>
            )}
          </div>
          <div className='user_footer_info'>
            <label className='user_info'>Contacto de ayuda:</label>
            <p className='user_data'>123 456 7890</p>
          </div>
        </div>
      )}
    </div>
  )
}

export default UserInfo