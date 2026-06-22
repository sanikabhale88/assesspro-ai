import { useEffect, useState } from "react";
import questions from "../data/questions";
import { useNavigate } from "react-router-dom";

function Exam(){

  const navigate = useNavigate()
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers,setAnswers] = useState({});
  const [timeLeft,setTimeLeft] = useState(10)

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
      </div>
    </div>
  )
}

export default Exam;