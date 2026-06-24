import { useNavigate } from "react-router-dom";

function Dashboard(){

    const user = JSON.parse(localStorage.getItem("user"))


    const navigate = useNavigate()

    function startExamBtn(){
        navigate('/instructions')
    }
    return(
    <div className="min-h-screen bg-gray-950 text-white flex flex-col items-center justify-center p-6">

        <div className="bg-gray-900 rounded-2xl shadow-xl p-8 w-full max-w-3xl">

            <h1 className="text-4xl font-bold text-center mb-2">
                AssessPro AI
            </h1>

            <p className="text-gray-400 text-center mb-8">
                AI-Powered Assessment Platform
            </p>

            <h2 className="text-2xl font-semibold mb-6">
                Welcome, {user?.name}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">

                <div className="bg-gray-800 p-4 rounded-xl">
                    <h3 className="text-gray-400">Questions</h3>
                    <p className="text-2xl font-bold">10</p>
                </div>

                <div className="bg-gray-800 p-4 rounded-xl">
                    <h3 className="text-gray-400">Duration</h3>
                    <p className="text-2xl font-bold">25 Min</p>
                </div>

                <div className="bg-gray-800 p-4 rounded-xl">
                    <h3 className="text-gray-400">AI Proctoring</h3>
                    <p className="text-2xl font-bold text-green-400">
                        Enabled
                    </p>
                </div>

            </div>

            <div className="bg-gray-800 p-4 rounded-xl mb-6">
                <h3 className="font-semibold mb-2">
                    Assessment Rules
                </h3>

                <ul className="text-gray-300 space-y-1">
                    <li>• Camera access is mandatory</li>
                    <li>• Face verification required before exam</li>
                    <li>• Multiple faces are not allowed</li>
                    <li>• 5 warnings will auto-submit the exam</li>
                </ul>
            </div>

            <button
                onClick={startExamBtn}
                className="
                    w-full
                    bg-blue-600
                    hover:bg-blue-700
                    py-3
                    rounded-xl
                    font-semibold
                    transition
                "
            >
                Start Assessment
            </button>

        </div>

    </div>
)
}

export default Dashboard;