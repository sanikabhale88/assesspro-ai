import { useNavigate } from "react-router-dom";

function Dashboard(){

    const user = JSON.parse(localStorage.getItem("user"))


    const navigate = useNavigate()

    function startExamBtn(){
        navigate('/instructions')
    }
    return(
        <div>
            <h1>Dashboard</h1>
            <h1>Welcome {user.name}</h1>

            <button onClick={startExamBtn}>
                Start Assesment
            </button>

        </div>
    )
}

export default Dashboard;