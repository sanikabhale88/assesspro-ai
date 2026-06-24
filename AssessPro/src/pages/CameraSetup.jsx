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

    function handleFaceStatus(faceCount){
        if (faceCount === 0){
            setFaceDetected(false);
            setFaceMessage("No face Detected")
        }else if(faceCount === 1){
            setFaceDetected(true);
            setFaceMessage("Face Verified")
        }else{
            setFaceDetected(false)
            setFaceMessage("Multiple Face Detected")
        }
    }


    return(
<div className="min-h-screen bg-gray-950 text-white flex items-center justify-center p-6">

    <div className="bg-gray-900 rounded-2xl shadow-xl p-8 w-full max-w-6xl">

        <h1 className="text-4xl font-bold mb-2">
            Candidate Verification
        </h1>

        <p className="text-gray-400 mb-8">
            Verify your identity before starting the assessment.
        </p>

        <div className="bg-gray-800 rounded-xl p-4 mb-6">
            <h3 className="text-lg font-semibold">
                Candidate: {user?.name}
            </h3>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-6">

            {/* Camera Card */}

            <div className="bg-gray-800 rounded-xl p-6">

                <h2 className="text-xl font-semibold mb-4">
                    Camera Preview
                </h2>

                <video
                    ref={videoRef}
                    autoPlay
                    className="
                        w-full
                        rounded-xl
                        border
                        border-gray-700
                    "
                />

                <button
                    onClick={enableCamera}
                    className="
                        mt-4
                        w-full
                        bg-blue-600
                        hover:bg-blue-700
                        py-3
                        rounded-xl
                        font-semibold
                    "
                >
                    Enable Camera
                </button>

            </div>

            {/* Verification Card */}

            <div className="bg-gray-800 rounded-xl p-6">

                <h2 className="text-xl font-semibold mb-6">
                    Verification Status
                </h2>

                <div className="space-y-4">

                    <div>
                        <p className="text-gray-400">
                            Camera Status
                        </p>

                        <p
                            className={
                                cameraEnabled
                                    ? "text-green-400 font-semibold"
                                    : "text-red-400 font-semibold"
                            }
                        >
                            {cameraEnabled ? "Enabled" : "Disabled"}
                        </p>
                    </div>

                    <div>
                        <p className="text-gray-400">
                            Face Detection
                        </p>

                        <p
                            className={
                                faceDetected
                                    ? "text-green-400 font-semibold"
                                    : "text-yellow-400 font-semibold"
                            }
                        >
                            {faceMessage}
                        </p>
                    </div>

                    {cameraError && (
                        <div className="bg-red-900/40 border border-red-600 rounded-lg p-3">
                            {cameraError}
                        </div>
                    )}

                </div>

                {cameraEnabled && faceDetected && (
                    <button
                        onClick={startExam}
                        className="
                            mt-8
                            w-full
                            bg-green-600
                            hover:bg-green-700
                            py-4
                            rounded-xl
                            font-semibold
                            text-lg
                        "
                    >
                        Start Exam →
                    </button>
                )}

            </div>

        </div>

        <FaceDetection
            videoRef={videoRef}
            onFaceStatusChange={handleFaceStatus}
        />

    </div>

</div>
)
}

export default CameraSetup;

