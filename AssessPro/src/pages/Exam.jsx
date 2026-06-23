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

  return(
    <div>
      <h1>Exam</h1>
      <div>
        
        <h2>Time Left :{minutes}:{seconds}</h2>
        <h3>Question {currentQuestion+1} of {questions.length}</h3>
        <h1>{questions[currentQuestion].question}</h1>
        {questions[currentQuestion].options.map((option,index)=>(
          <div key={index}>
            <input 
            type="radio"
            name="answer"
            checked={
            answers[questions[currentQuestion].id] === option
            }
            onChange={()=>{
              
              handleAnswerSelect(option)
            }}/>
            <label>{option}</label>

          </div>
        ))
        }
        <button onClick={PreviousQue}
        disabled={currentQuestion === 0}>Previous</button>

        <button onClick={NextQue}
        disabled={currentQuestion === questions.length-1}>Next</button>
        <button onClick={handleSubmitExam}>Submit Exam</button>
        <video ref={videoRef} autoPlay width="250"/>
        <h3>Warnings :{warnings}</h3>
        <h3>{warningMessage}</h3>

      </div>
      <FaceDetection videoRef={videoRef} onFaceStatusChange={handleFaceStatus}/>
    </div>
  )
}

export default Exam;