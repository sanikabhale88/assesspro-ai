function Result(){

  const score = localStorage.getItem("score")
  const totalQuestions = localStorage.getItem("totalQuestions")

  return(
    <div>
      <h1>Result</h1>
      <h1>Your score = {score}/{totalQuestions}</h1>
    </div>
  )
}

export default Result;