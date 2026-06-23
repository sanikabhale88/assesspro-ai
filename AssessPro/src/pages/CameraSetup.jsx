import {  useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import FaceDetection from "../components/FaceDetection";

function CameraSetup(){

    const navigate = useNavigate()
    const user = JSON.parse(localStorage.getItem("user"))

    function startExam(){
        navigate('/exam')
    }

    const[cameraEnabled , setCameraEnabled] = useState(false)
    const[cameraError, setCameraError] = useState("")
    const [faceDetected, setFaceDetected] = useState(false)
    const [faceMessage, setFaceMessage] = useState("")
    

    const videoRef = useRef(null)
    useEffect(()=>{
        console.log(videoRef.current)
    },[])
    
    

    const enableCamera = async()=>{
        setCameraError("")
        try{
            const stream = await navigator.mediaDevices.getUserMedia({video:true})
            videoRef.current.srcObject = stream;
            setCameraEnabled(true)
        } catch(error){
            setCameraError("Camera permission denied")
            
            
        }
    }


    return(
        <div>
            {/* ?. means if user exists get name if not return undefined*/}
            <h3>Candidate : {user?.name}</h3>
            <h1>Camera Setup</h1>
            {cameraError && <p>{cameraError}</p>}
            <button onClick={enableCamera}>Enable Camera</button>
            <video ref={videoRef}
            autoPlay
            ></video>
            {cameraEnabled &&  faceDetected &&<button onClick={startExam}>Start Exam</button>}
            <h3>Camera status :{cameraEnabled ? "Enabled" : "Disabled"}</h3>

            <FaceDetection videoRef = {videoRef}
            setFaceDetected={setFaceDetected}
            setFaceMessage={setFaceMessage}/>
            <h3>{faceMessage}</h3>
        </div>
    )
}

export default CameraSetup;

