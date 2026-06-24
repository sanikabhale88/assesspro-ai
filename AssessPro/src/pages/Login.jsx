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
    <div className="min-h-screen bg-gray-950 flex items-center justify-center p-6">

        <div className="bg-gray-900 rounded-2xl shadow-xl p-8 w-full max-w-md">

            <div className="text-center mb-8">
                <h1 className="text-4xl font-bold text-white mb-2">
                    AssessPro AI
                </h1>

                <p className="text-gray-400">
                    Sign in to continue your assessment
                </p>
            </div>

            <form
                onSubmit={handleSubmit}
                className="space-y-5"
            >

                <div>
                    <label className="block text-gray-300 mb-2">
                        Username
                    </label>

                    <input
                        type="text"
                        placeholder="Enter your name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className="
                            w-full
                            bg-gray-800
                            border
                            border-gray-700
                            rounded-xl
                            px-4
                            py-3
                            text-white
                            focus:outline-none
                            focus:border-blue-500
                        "
                    />
                </div>

                <div>
                    <label className="block text-gray-300 mb-2">
                        Password
                    </label>

                    <input
                        type="password"
                        placeholder="Enter password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        className="
                            w-full
                            bg-gray-800
                            border
                            border-gray-700
                            rounded-xl
                            px-4
                            py-3
                            text-white
                            focus:outline-none
                            focus:border-blue-500
                        "
                    />
                </div>

                <button
                    className="
                        w-full
                        bg-blue-600
                        hover:bg-blue-700
                        text-white
                        font-semibold
                        py-3
                        rounded-xl
                        transition
                    "
                >
                    Login
                </button>

            </form>

        </div>

    </div>
)
}

export default Login;