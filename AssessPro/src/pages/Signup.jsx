import { useState } from "react";
import { Link } from "react-router-dom";



function Signup(){

  // const[name,setName] = useState('')
  // const [email,setEmail] = useState('')
  // const[password,setPassword] = useState('')

  const[formData, setFormData] = useState({
    name:"",
    email:"",
    password:"",
    confirmPass:""
  })

  
  const handleSubmit=(e)=>{
    e.preventDefault();

    if(Object.values(formData).includes("")){
      alert("Please fill all feilds")
      return;
    }

    if(formData.password !== formData.confirmPass){
      alert("password did not match")
      return;
    }

    localStorage.setItem("user",JSON.stringify(formData))

    console.log("user registered Successfully")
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
      <form onSubmit={handleSubmit}>
        <h1>SignUp</h1>

        <input type="text" placeholder="Enter your name" 
          name="name"
          value = {formData.name}
          onChange={handleChange}/>

        <input type="email" placeholder="Enter your email"
        name="email"
        value= {formData.email}
        onChange={handleChange}
        />

        <input type="password" placeholder="Enter Password"
        name="password"
        value = {formData.password}
        onChange={handleChange}
        />

        <input type="password" placeholder="Confirm Password"
        name="confirmPass"
        value={formData.confirmPass}
        onChange={handleChange}
        
        />

        <button>Submit</button>
        <h4>Already have an account,
          <Link to="/Login">Login</Link>
        </h4>
      </form>
    </div>
  )
}

export default Signup;