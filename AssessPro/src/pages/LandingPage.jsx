import { Navigate, useNavigate } from "react-router-dom";
import Button from "../components/Button";


function LandingPage(){

  const navigate= useNavigate();

  return(
    <div>
      <h1>Landing page</h1>

      <Button 
      text="Login"
      onClick={()=>navigate("/login")}
      />

      <Button 
      text="Get Started"
      onClick={()=>navigate("/signup")}
      />

    </div>
  )
}

export default LandingPage;