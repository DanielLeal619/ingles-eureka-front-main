import { Route, Routes } from 'react-router-dom';
import './App.css';

import 'bootstrap/dist/css/bootstrap.min.css';

import HomePage from './pages/HomePage';
import ContactPage from './pages/contact/ContactPage';
import ExercisesPage from './pages/exercises/ExercisesPage.jsx';
import MethodPage from './pages/method/MethodPage';
import RegisterPage from './pages/register/RegisterPage';
import LoginPage from './pages/login/LoginPage';
import PrivacyPolicyPage from './pages/termscondandprivacy/PrivacyPolicyPage';
import TermsConditionsPage from './pages/termscondandprivacy/TermsConditionsPage';
import RecoverPassword from './pages/recoverpassword/RecoverPassword';
import AudioExercisePage from './pages/audioExercise/AudioExercisePage.jsx'

//Importing components
import NavbarIn from './components/navbarIn/NavbarIn.jsx'
import NavbarOut from './components/navbarOut/NavbarOut.jsx'
import Footer from './components/footer/footer';
import Classes from './pages/classes/Classes';
import LessonsPage from './pages/lessons/LessonsPage';
import UserProfilePage from './pages/userprofile/UserProfilePage';
import ProtectedRoute from './hooks/ProtectedRoute.jsx';
import { useContext } from 'react';
import { UserContext } from './hooks/UserContext.jsx';



function App() {
  const { user } = useContext(UserContext);

  return (
    <div>
      {user ? <NavbarIn /> : <NavbarOut />}
      <Routes>
        {/* Public Routes */}
        <Route path='/' element={<HomePage />} />
        <Route path='/contact' element={<ContactPage />} />
        <Route path='/method' element={<MethodPage />} />
        <Route path='/register' element={<RegisterPage />} />
        <Route path='/login' element={<LoginPage />} />
        <Route path='/terms-conditions' element={<TermsConditionsPage />} />
        <Route path='/privacy-policy' element={<PrivacyPolicyPage />} />
        <Route path='/recover-password' element={<RecoverPassword />} />
        {/* Protected Routes */}
        <Route
          path='/exercises'
          element=
          {
            <ProtectedRoute>
              <ExercisesPage />
            </ProtectedRoute>
          }
        />
        <Route
          path='/classes'
          element=
          {
            <ProtectedRoute>
              <Classes />
            </ProtectedRoute>
          }
        />
        <Route
          path='/lessons'
          element=
          {
            <ProtectedRoute>
              <LessonsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path='/user-profile'
          element=
          {
            <ProtectedRoute>
              <UserProfilePage />
            </ProtectedRoute>
          }
        />
        <Route
          path='/audio-exercises'
          element=
          {
            <ProtectedRoute>
              <AudioExercisePage />
            </ProtectedRoute>
          }
        />
      </Routes>
      <div> <Footer /> </div>
    </div>
  )
}

export default App
