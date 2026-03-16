import React,{useState} from "react";
import Mumbai from "./Mumbai";
import Delhi from "./Delhi";
import Pune from "./Pune";
const About = () => {
  let [showDiscription, setShowDiscription] = useState("")
  let handleBtn =(e) => {
    setShowDiscription(e)
  }
  return (
    <div className="about">
      <div className="citycnt">
        <button onClick={()=> {handleBtn("Mumbai")}}>Mumbai</button>
        <button onClick={()=> {handleBtn("Pune")}}>Pune</button>
        <button onClick={()=> {handleBtn("Delhi")}}>Delhi</button>
      </div>
      <div className="discriptioncnt">
        {
          showDiscription === "Delhi" ? <Delhi/>: ""
        }
        {
          showDiscription === "Pune" ? <Pune/>: ""
        }
        {
          showDiscription === "Mumbai" ? <Mumbai/> : ""
        }




      </div>
    </div>
  );
};

export default About;