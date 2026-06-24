function Result(){

  const score = localStorage.getItem("score")
  const totalQuestions = localStorage.getItem("totalQuestions")
  const percentage = ((score / totalQuestions) * 100).toFixed(0);

return (
<div className="min-h-screen bg-gray-950 flex items-center justify-center p-6">

    <div className="bg-gray-900 rounded-2xl shadow-xl p-10 w-full max-w-3xl text-center">

        {/* Header */}

        <h1 className="text-4xl font-bold text-white mb-4">
            Assessment Complete 🎉
        </h1>

        <p className="text-gray-400 mb-8">
            Your assessment has been submitted successfully.
        </p>

        {/* Score Card */}

        <div className="bg-gray-800 rounded-2xl p-8 mb-8">

            <h2 className="text-xl text-gray-400 mb-4">
                Final Score
            </h2>

            <div className="text-6xl font-bold text-blue-400">
                {score}/{totalQuestions}
            </div>

        </div>

        {/* Statistics */}

        <div className="grid grid-cols-3 gap-4 mb-8">

            <div className="bg-gray-800 rounded-xl p-4">

                <p className="text-gray-400">
                    Correct Answers
                </p>

                <p className="text-3xl font-bold text-green-400">
                    {score}
                </p>

            </div>

            <div className="bg-gray-800 rounded-xl p-4">

                <p className="text-gray-400">
                    Total Questions
                </p>

                <p className="text-3xl font-bold text-blue-400">
                    {totalQuestions}
                </p>

            </div>

            <div className="bg-gray-800 rounded-xl p-4">

                <p className="text-gray-400">
                    Percentage
                </p>

                <p className="text-3xl font-bold text-yellow-400">
                    {percentage}%
                </p>

            </div>

        </div>

        {/* Success Message */}

        <div className="bg-green-950 border border-green-700 rounded-xl p-5 mb-6">

            <p className="text-green-300 font-semibold text-lg">
                ✓ Assessment Submitted Successfully
            </p>

            <p className="text-gray-300 mt-2">
                You may now safely close this window or navigate away from the assessment portal.
            </p>

        </div>

        {/* Footer */}

        <div className="bg-blue-950 border border-blue-700 rounded-xl p-4">

            <p className="text-gray-200">
                Thank you for taking the assessment.
            </p>

        </div>

    </div>

</div>
);
}

export default Result;