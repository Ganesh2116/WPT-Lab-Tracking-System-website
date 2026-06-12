// import React, { useState } from 'react';
// import API from '../services/api';
// import { useNavigate } from 'react-router-dom';

// const Register = () => {
//   const [form, setForm] = useState({
//     username: '',
//     password: '',
//     role: 'student',
//     studentId: ''
//   });

//   const [error, setError] = useState('');
//   const navigate = useNavigate();

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError('');

//     try {
//       const res = await API.post('/auth/register', form);
//       alert(res.data.msg);

//       // redirect to login after success
//       navigate('/login');

//     } catch (err) {
//       setError(err.response?.data?.msg || 'Registration failed');
//     }
//   };

//   return (
//     <div style={{ maxWidth: '400px', margin: '80px auto' }}>
//       <h2>Register User</h2>

//       <form onSubmit={handleSubmit}>
//         <input
//           name="username"
//           placeholder="Username / Email"
//           onChange={handleChange}
//           required
//           style={{ width: '100%', marginBottom: '10px' }}
//         />

//         <input
//           name="password"
//           type="password"
//           placeholder="Password"
//           onChange={handleChange}
//           required
//           style={{ width: '100%', marginBottom: '10px' }}
//         />

//         <select
//           name="role"
//           onChange={handleChange}
//           style={{ width: '100%', marginBottom: '10px' }}
//         >
//           <option value="student">Student</option>
//           <option value="instructor">Instructor</option>
//         </select>

//         <input
//           name="studentId"
//           placeholder="Student ID (optional)"
//           onChange={handleChange}
//           style={{ width: '100%', marginBottom: '10px' }}
//         />

//         <button type="submit" style={{ width: '100%' }}>
//           Register
//         </button>

//         {error && <p style={{ color: 'red' }}>{error}</p>}
//       </form>
//     </div>
//   );
// };

// export default Register;

import React, { useState } from 'react';
import API from '../services/api';
import { useNavigate } from 'react-router-dom';

const Register = () => {
  const [form, setForm] = useState({
    username: '',
    password: '',
    role: 'student',
    studentId: ''
  });

  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const res = await API.post('/auth/register', form);

      alert(res.data.msg);
      navigate('/login');

    } catch (err) {
      console.log("REGISTER ERROR:", err.response?.data);
      setError(err.response?.data?.msg || 'Registration failed');
    }
  };

  return (
    <div style={{ maxWidth: '400px', margin: '80px auto' }}>
      <h2>Register</h2>

      <form onSubmit={handleSubmit}>

        <input
          name="username"
          placeholder="Username"
          onChange={handleChange}
          required
        />

        <input
          name="password"
          type="password"
          placeholder="Password"
          onChange={handleChange}
          required
        />

        <select name="role" onChange={handleChange}>
          <option value="student">Student</option>
          <option value="instructor">Instructor</option>
        </select>

        <input
          name="studentId"
          placeholder="Student ID (optional)"
          onChange={handleChange}
        />

        <button type="submit">Register</button>

        {error && <p style={{ color: 'red' }}>{error}</p>}
      </form>
    </div>
  );
};

export default Register;