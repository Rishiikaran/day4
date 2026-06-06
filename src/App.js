import './App.css';
import { useState } from 'react';

function App() {
  // const [inputValue, setInputValue] = useState('');
  // const [mybio, setMyBio] = useState('');
  // const [role, setRole] = useState('');
   const [formData, setFormData] = useState({
    username: "",
    email:"",
    age:"",
    city:"",
    bio: "",
    role: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };
  const handleSubmit = (event) => {
    event.preventDefault();
    console.log(formData);
    
    
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <label>UserName</label>
         <input
            
            name="username"
            value={formData.username}
            onChange={handleChange}
            placeholder=''
          />
        <br/>
        <label>Email</label>
         <input
            
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder=''
          />

        <br/>
        <label>Age</label>
        <input
            
            name="age"
            value={formData.age}
            onChange={handleChange}
            placeholder=''
          /><br/>
          <label>City</label>
          <input
            
            name="city"
            value={formData.city}
            onChange={handleChange}
            placeholder=''
          /> <br/>
          <label>Bio</label>
       <input
            
            name="bio"
            value={formData.bio}
            onChange={handleChange}
            placeholder=''
          /> <br/>

        <label>Role</label>
        <select
            name="role"
            value={formData.role}
            onChange={handleChange}
          >
            <option value="">Select a role</option>
            <option value="developer">Developer</option>
            <option value="designer">Designer</option>
            <option value="manager">Manager</option>
          </select><br/>

        <button type="submit">Submit</button>
      </form>

{/*       
      <p>Name: {formData.name}</p>
      <p>Bio: {formData.bio}</p>
      <p>Role: {formData.role}</p> */}
    </div>
  );
}

export default App;
