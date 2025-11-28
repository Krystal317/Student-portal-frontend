// App.jsx
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home.jsx';
import Register from './pages/Register.jsx';
import Login from './pages/Login.jsx';
import Lecturer from './pages/Lecturer.jsx';
import Student from './pages/Student.jsx';
import './App.css'; // ✅ Include this for styles

function App() {
  return (
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/register' element={<Register />} />
      <Route path='/login' element={<Login />} />
      <Route path='/lecturer' element={<Lecturer />} />
      <Route path='/student' element={<Student />} />
    </Routes>
  );
}

export default App;
