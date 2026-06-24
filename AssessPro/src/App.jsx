import LandingPage from "./pages/LandingPage";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Exam from "./pages/Exam";
import Result from "./pages/Result";
import Dashboard from "./pages/Dashboard";
import { Routes, Route } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";
import Instructions from "./pages/Instructions";
import CameraSetup from "./pages/CameraSetup";


function App(){
  return(
    <div>
      {/* <h1 className="text-4xl font bold text-blue-600">Talwind Working</h1> */}
      <Routes>
        <Route path="/" element={<LandingPage/>}/>
        <Route path='login' element={<Login/>}/>
        <Route path='signup' element={<Signup/>}/>
        <Route path='exam' element={
          <ProtectedRoute><Exam/></ProtectedRoute>}/>
        <Route path='result' element={
          <ProtectedRoute><Result/></ProtectedRoute>
        }/>
        <Route path="dashboard" element={
          <ProtectedRoute><Dashboard/></ProtectedRoute> }/>
        <Route path="instructions" element={  
          <ProtectedRoute><Instructions/></ProtectedRoute>
        }/>
        <Route path="cameraSetup" element={
          <ProtectedRoute><CameraSetup/></ProtectedRoute>
        }/>
        
    </Routes>
    </div>
    
  )
}

export default App;