import { useEffect, useRef, useState } from "react";
import questions from "../data/questions";
import { useNavigate } from "react-router-dom";
import FaceDetection from "../components/FaceDetection";

function Exam(){

  const videoRef = useRef(null);
  const warningTimeoutRef = useRef(null);

  const navigate = useNavigate()
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers,setAnswers] = useState({});
  const [timeLeft,setTimeLeft] = useState(1000)
  const [warnings , setWarnings] = useState(0);
  const [warningMessage , setWarningMessage] = useState("")

  useEffect(()=>{
    async function startCamera(){
      const stream = await navigator.mediaDevices.getUserMedia({video :true})

      videoRef.current.srcObject = stream
      await videoRef.current.play();
    }
    startCamera();
  },[]);

  useEffect(()=>{
    const timer = setInterval(()=>{
      setTimeLeft((prevTime)=>{
        if(prevTime<=0){
          clearInterval(timer);
          return 0
        }
        return prevTime-1
      });
    },1000)
    

    return()=>{
      clearInterval(timer)
    };
  },[])

  useEffect(()=>{
    if(timeLeft === 0){
      handleSubmitExam()
    }
  },[timeLeft])

  useEffect(()=>{
    if(warnings >= 5){
      alert("Maximum warnings reached. Exam will be submitted.")

      handleSubmitExam();
    }
  },[warnings])

  const minutes =Math.floor(timeLeft/60)
  const seconds = timeLeft % 60;

  const PreviousQue = ()=>{
    setCurrentQuestion(currentQuestion -1);
  }

  const NextQue = ()=>{
    setCurrentQuestion(currentQuestion+1);
  }

  const handleAnswerSelect =(option)=>{
    const id = questions[currentQuestion].id;
    

    setAnswers((preAnswers)=>({
      ...preAnswers,
      [id] :option
    }));

    console.log({
      ...answers,
      [id] :option
    })

    
  }

  const handleSubmitExam = ()=>{
    let score = 0;
    for(let question of questions){
      if(answers[question.id]=== question.correctAns){
        score++
      }
      
    }
    localStorage.setItem("score",score)
    localStorage.setItem("totalQuestions",questions.length)
    navigate("/result")

  }

  function handleFaceStatus(faceCount){
    
    if(faceCount === 1){
      setWarningMessage("");

      if(warningTimeoutRef.current){
        clearTimeout(warningTimeoutRef.current);
        warningTimeoutRef.current = null
      }
      return;
    }

    if(faceCount === 0){

        setWarningMessage("No Face Detected");

        if(!warningTimeoutRef.current){

            warningTimeoutRef.current = setTimeout(() => {

                setWarnings(prev => prev + 1);

                warningTimeoutRef.current = null;

            }, 5000);
        }
    }
    else{

        setWarningMessage("Multiple Faces Detected");

        if(!warningTimeoutRef.current){

            warningTimeoutRef.current = setTimeout(() => {

                setWarnings(prev => prev + 1);

                warningTimeoutRef.current = null;

            }, 5000);
        }
    }

  }

 return (
  <div className="min-h-screen bg-gray-950 text-white p-6">

    <div className="max-w-7xl mx-auto">

      {/* Header */}

      <div className="flex justify-between items-center mb-6">

        <h1 className="text-3xl font-bold">
          AssessPro AI Exam
        </h1>

        <div className="flex gap-4">

          <div className="bg-gray-800 px-4 py-2 rounded-xl">
            ⏱ {minutes}:{seconds.toString().padStart(2, "0")}
          </div>

          <div className="bg-red-900 px-4 py-2 rounded-xl">
            ⚠ {warnings}/5
          </div>

        </div>

      </div>

      <div className="grid lg:grid-cols-5 gap-6">

        {/* Question Section */}

        <div className="lg:col-span-4 bg-gray-900 rounded-2xl p-8">

          <p className="text-gray-400 mb-2">
            Question {currentQuestion + 1} of {questions.length}
          </p>

          <h2 className="text-3xl font-semibold mb-10">
            {questions[currentQuestion].question}
          </h2>

          <div className="space-y-4">

            {questions[currentQuestion].options.map((option, index) => (

              <label
                key={index}
                className="
                  flex
                  items-center
                  gap-4
                  bg-gray-800
                  p-5
                  rounded-xl
                  cursor-pointer
                  hover:bg-gray-700
                  transition
                "
              >

                <input
                  type="radio"
                  name="answer"
                  checked={
                    answers[questions[currentQuestion].id] === option
                  }
                  onChange={() => {
                    handleAnswerSelect(option);
                  }}
                />

                <span className="text-lg">
                  {option}
                </span>

              </label>

            ))}

          </div>

          <div className="flex mt-10">

            <button
              onClick={PreviousQue}
              disabled={currentQuestion === 0}
              className="
                bg-gray-700
                px-5
                py-3
                rounded-xl
                disabled:opacity-50
              "
            >
              Previous
            </button>

            <button
              onClick={NextQue}
              disabled={currentQuestion === questions.length - 1}
              className="
                ml-4
                bg-blue-600
                hover:bg-blue-700
                px-5
                py-3
                rounded-xl
              "
            >
              Next
            </button>

            <button
              onClick={handleSubmitExam}
              className="
                ml-auto
                bg-green-600
                hover:bg-green-700
                px-6
                py-3
                rounded-xl
              "
            >
              Submit Exam
            </button>

          </div>

        </div>

        {/* Monitoring Panel */}

        <div className="bg-gray-900 rounded-2xl p-6">

          <h2 className="text-xl font-semibold mb-6">
            AI Monitoring
          </h2>

          <div className="space-y-4">

            <div className="bg-gray-800 rounded-xl p-4">

              <p className="text-gray-400 text-sm mb-2">
                Monitoring Status
              </p>

              <p className="text-green-400 font-semibold">
                🟢 Active
              </p>

            </div>

            <div className="bg-gray-800 rounded-xl p-4">

              <p className="text-gray-400 text-sm mb-2">
                Face Status
              </p>

              <p
                className={
                  warningMessage
                    ? "text-yellow-400 font-semibold"
                    : "text-green-400 font-semibold"
                }
              >
                {warningMessage || "Face Verified"}
              </p>

            </div>

            <div className="bg-gray-800 rounded-xl p-4">

              <p className="text-gray-400 text-sm mb-2">
                Proctoring Rules
              </p>

              <ul className="text-sm space-y-2 text-gray-300">
                <li>• Face must remain visible</li>
                <li>• Multiple faces prohibited</li>
                <li>• 5 warnings = auto submit</li>
              </ul>

            </div>

          </div>

        </div>

      </div>

      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        className="hidden"
      />

      <FaceDetection
        videoRef={videoRef}
        onFaceStatusChange={handleFaceStatus}
      />

    </div>

  </div>
);
}

export default Exam;
