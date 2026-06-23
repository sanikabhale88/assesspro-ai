import { useNavigate } from "react-router-dom";

function Instructions(){

    const navigate = useNavigate()

    function startExamBtn(){
        navigate('/cameraSetup')
    }

    return (
        <div>
            <h1>Assessment Instructions</h1>
            <ul>
                <li>Total Questions: 20</li>
                <li>Duration: 30 Minutes</li>
                <li>No tab switching allowed</li>
                <li>Camera must remain ON</li>
                <li>Face should be visible</li>
                <li>Multiple faces are prohibited</li>
            </ul>
            <button onClick={startExamBtn}>Start Exam</button>
        </div>
    )
}

export default Instructions;
