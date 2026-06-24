import {  useNavigate } from "react-router-dom";



function LandingPage(){

  const navigate= useNavigate();

  function handleDemo(){
    localStorage.setItem(
  "user",
  JSON.stringify({
    name: "Demo User",
    email: "demo@assesspro.ai"
  })
)
    localStorage.setItem("isLoggedIn",true);  
    navigate('/dashboard')
  }

return (
<div className="min-h-screen bg-gray-950 text-white">

    <div className="max-w-7xl mx-auto px-6 py-12">

        {/* Navbar */}

        <nav className="flex justify-between items-center mb-24">

            <h1 className="text-3xl font-bold">
                AssessPro AI
            </h1>

            <div className="flex gap-4">

                <button
                    onClick={() => navigate("/login")}
                    className="
                        bg-gray-800
                        hover:bg-gray-700
                        px-5
                        py-2
                        rounded-xl
                        font-medium
                        transition
                    "
                >
                    Login
                </button>

                <button
                    onClick={() => navigate("/signup")}
                    className="
                        bg-blue-600
                        hover:bg-blue-700
                        px-5
                        py-2
                        rounded-xl
                        font-medium
                        transition
                    "
                >
                    Get Started
                </button>
                <button 
                onClick={handleDemo}
                className="
      bg-green-600
    hover:bg-green-700
    px-5
    py-2
    rounded-xl
    font-medium
    transition
"
                >Try Demo</button>

            </div>

        </nav>

        {/* Hero Section */}

        <div className="text-center mb-24">

            <h1 className="text-7xl font-bold mb-6">
                AssessPro AI
            </h1>
            

            <p className="text-3xl text-blue-400 mb-6">
                Secure AI-Powered Assessment Platform
            </p>

            <div className="mb-8">
    <span className="
        bg-green-900
        text-green-300
        px-4
        py-2
        rounded-full
        text-sm
        font-medium
    ">
        🚀 Instant Demo Available
    </span>
</div>

            <p className="text-gray-400 max-w-4xl mx-auto text-xl leading-9">
                Conduct secure online assessments with intelligent candidate
                verification, real-time monitoring, and automated exam integrity
                controls designed for modern evaluation workflows.
            </p>

        </div>
        

        {/* Features */}

        <div className="grid md:grid-cols-3 gap-8 mb-20">

            <div className="bg-gray-900 rounded-2xl p-8">

                <h3 className="text-2xl font-semibold mb-4">
                    🤖 AI Verification
                </h3>

                <p className="text-gray-400 leading-8">
                    AI-powered candidate verification before the assessment begins.
                </p>

            </div>

            <div className="bg-gray-900 rounded-2xl p-8">

                <h3 className="text-2xl font-semibold mb-4">
                    📹 Real-Time Monitoring
                </h3>

                <p className="text-gray-400 leading-8">
                    Continuous monitoring to maintain a secure testing environment.
                </p>

            </div>

            <div className="bg-gray-900 rounded-2xl p-8">

                <h3 className="text-2xl font-semibold mb-4">
                    ⚡ Smart Proctoring
                </h3>

                <p className="text-gray-400 leading-8">
                    Automated detection of suspicious activity and policy violations.
                </p>

            </div>

        </div>

        {/* Footer Message */}

        <div className="text-center border-t border-gray-800 pt-10">

            <h2 className="text-3xl font-bold mb-4">
                Ready to Begin?
            </h2>

            <p className="text-gray-400 text-lg">
                Create an account and experience secure AI-assisted assessments.
            </p>

        </div>

    </div>

</div>
);
}

export default LandingPage;