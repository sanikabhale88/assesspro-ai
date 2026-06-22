import { FaceLandmarker, FilesetResolver } from "@mediapipe/tasks-vision";
import { useEffect, useRef } from "react";


function FaceDetection({videoRef}) {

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

        }

        loadModel()

    },[])


    console.log(videoRef)

    return (
        <div>
            <h1>Face detection Component v2</h1>
        </div>
    )
}

export default FaceDetection;