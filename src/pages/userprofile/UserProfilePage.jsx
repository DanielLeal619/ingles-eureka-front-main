import React from 'react'
import './UserProfilePage.css'
import UserInfo from '../../components/userProfileInfo/UserInfo'

const UserProfilePage = () => {
  return (
    <div className='user_page'>
      <div className='user_profile_container'>
        <UserInfo/>
      </div>
    </div>
  )
}

export default UserProfilePage
