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
    <div className="min-h-screen bg-gray-950 flex items-center justify-center p-6">

        <div className="bg-gray-900 rounded-2xl shadow-xl p-8 w-full max-w-md">

            <div className="text-center mb-8">
                <h1 className="text-4xl font-bold text-white mb-2">
                    AssessPro AI
                </h1>

                <p className="text-gray-400">
                    Create your account
                </p>
            </div>

            <form
                onSubmit={handleSubmit}
                className="space-y-5"
            >

                <div>
                    <label className="block text-gray-300 mb-2">
                        Full Name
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
                        Email
                    </label>

                    <input
                        type="email"
                        placeholder="Enter your email"
                        name="email"
                        value={formData.email}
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

                <div>
                    <label className="block text-gray-300 mb-2">
                        Confirm Password
                    </label>

                    <input
                        type="password"
                        placeholder="Confirm password"
                        name="confirmPass"
                        value={formData.confirmPass}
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
                    Create Account
                </button>

            </form>

            <div className="mt-6 text-center text-gray-400">
                Already have an account?
                <Link
                    to="/login"
                    className="text-blue-400 hover:text-blue-300 ml-2"
                >
                    Login
                </Link>
            </div>

        </div>

    </div>
)
}

export default Signup;