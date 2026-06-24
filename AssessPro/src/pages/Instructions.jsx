import { useNavigate } from "react-router-dom";

function Instructions() {
    const navigate = useNavigate();

    function startExamBtn() {
        navigate("/cameraSetup");
    }

    return (
        <div className="min-h-screen bg-gray-950 text-white flex items-center justify-center p-6">

            <div className="bg-gray-900 rounded-2xl shadow-xl p-8 w-full max-w-6xl">

                {/* Header */}
                <div className="mb-10">
                    <h1 className="text-5xl font-bold mb-3">
                        Assessment Instructions
                    </h1>

                    <p className="text-gray-400 text-lg">
                        Please read all instructions carefully before starting the assessment.
                    </p>
                </div>

                {/* Cards Section */}
                <div className="grid md:grid-cols-2 gap-6 mb-8">

                    {/* Exam Information */}
                    <div className="bg-gray-800 rounded-xl p-6">

                        <h2 className="text-2xl font-semibold mb-6">
                            Exam Information
                        </h2>

                        <ul className="space-y-4 text-gray-300 text-lg">
                            <li>📝 Total Questions: 20</li>
                            <li>⏱ Duration: 30 Minutes</li>
                            <li>📷 Camera must remain ON</li>
                            <li>👤 Face should remain visible</li>
                            <li>🚫 Multiple faces are prohibited</li>
                            <li>⚠ 5 warnings will auto-submit the exam</li>
                            <li>🚫 No tab switching allowed</li>
                        </ul>

                    </div>

                    {/* AI Proctoring */}
                    <div
                        className="
                        bg-gradient-to-br
                        from-blue-900
                        to-indigo-950
                        border
                        border-blue-700
                        rounded-xl
                        p-6
                    "
                    >
                        <h2 className="text-2xl font-semibold mb-6">
                            AI Proctoring Enabled
                        </h2>

                        <p className="text-gray-200 text-lg leading-8">
                            This assessment uses AI-based face monitoring
                            to verify candidate presence throughout the exam.
                            Suspicious activity such as missing faces,
                            multiple faces, or repeated violations may
                            generate warnings and lead to automatic
                            submission.
                        </p>

                        <div className="mt-6 bg-black/20 rounded-lg p-4">
                            <p className="font-medium text-blue-200">
                                ✓ Face Verification Required
                            </p>
                            <p className="font-medium text-blue-200">
                                ✓ Real-Time Monitoring Active
                            </p>
                            <p className="font-medium text-blue-200">
                                ✓ Warning-Based Auto Submission
                            </p>
                        </div>
                    </div>

                </div>

                {/* Button */}
                <button
                    onClick={startExamBtn}
                    className="
                        w-full
                        bg-blue-600
                        hover:bg-blue-700
                        py-4
                        rounded-xl
                        font-semibold
                        text-lg
                        transition-all
                        duration-300
                    "
                >
                    Continue to Camera Setup →
                </button>

            </div>

        </div>
    );
}

export default Instructions;