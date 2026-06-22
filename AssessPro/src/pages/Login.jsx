import { useState } from "react";
import { useNavigate } from "react-router-dom";


function Login(){

  const navigate = useNavigate()

  const [formData,setFormData] = useState({
    name:"",
    password:""
  })

  const handleSubmit=(e)=>{

    e.preventDefault()

    const storedUser = JSON.parse(localStorage.getItem("user"))

    if(!storedUser){
      alert("No user found");
      return;
    }

    if(formData.name === storedUser.name && formData.password === storedUser.password){
      localStorage.setItem("isLoggedIn",true)
      alert("Login Succesful")
      navigate("/dashboard")


    }else{
      alert("invalid credentials")
    }

  }

  const handleChange=(e)=>{
    const{name,value} = e.target;

    setFormData({
      ...formData,
      [name]:value
    })
  }

  return(
    <div>
      <h1>Login page</h1>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Enter your name"
        name="name"
        value={formData.name} 
        onChange={handleChange}
        />
        <input type="password" placeholder="Enter password"
        name="password"
        value={formData.password}
        onChange={handleChange}/>
        <button>Login </button>
        
      </form>
    </div>
  )
}

export default Login;