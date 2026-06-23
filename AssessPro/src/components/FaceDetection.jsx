import { FaceLandmarker, FilesetResolver } from "@mediapipe/tasks-vision";
import { useEffect, useRef } from "react";


function FaceDetection({videoRef,
    setFaceDetected,
    setFaceMessage}) {

    const detectorRef =  useRef(null)

    useEffect(()=>{

        async function loadModel(){

            const vision = await FilesetResolver.forVisionTasks(
  "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@latest/wasm"
);

const faceLandmarker = await FaceLandmarker.createFromOptions(
  vision,
  {
    baseOptions: {
      modelAssetPath:
        "https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task"
    },
    runningMode: "VIDEO",
    numFaces: 2
  }
);

detectorRef.current = faceLandmarker;

console.log("Face Landmarker Loaded");
detectFace();

        }

        loadModel()

    },[])
function detectFace() {

    if (
    !detectorRef.current ||
    !videoRef.current ||
    videoRef.current.videoWidth === 0 ||
    videoRef.current.videoHeight === 0
) {
    requestAnimationFrame(detectFace);
    return;
}

    const results = detectorRef.current.detectForVideo(
        videoRef.current,
        performance.now()
    );
    const faceCount = results.faceLandmarks.length;

   if(faceCount === 0){
    setFaceDetected(false);
    setFaceMessage("No Face Detected");
}
else if(faceCount === 1){
    setFaceDetected(true);
    setFaceMessage("Face Verified");
}
else{
    setFaceDetected(false);
    setFaceMessage("Multiple Faces Detected");
}

    requestAnimationFrame(detectFace);
}

    console.log(videoRef)

    return (
        <div>
            <h1>Face detection Component v2</h1>
        </div>
    )
}

export default FaceDetection;