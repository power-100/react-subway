import React, { useState } from 'react'
import Mumbai from './Mumbai'
import Delhi from './Delhi'
import Pune from './Pune'

const About2 = () => {
  const [showDetails, setShowDetails] = useState("")
  const handlebtn = (e) => {
    setShowDetails(e)
  }
  return (
    <div>
      <div className='citycnt'>
        <button onClick={() => handlebtn("Laptop")}>Laptop</button>
        <button onClick={() => handlebtn("Mobile")}>Mobile</button>
        <button onClick={() => handlebtn("TV")}>TV</button>
        <button onClick={() => handlebtn("AC")}>AC</button>
      </div>
      <div className='discriptioncnt'>
        { 
          showDetails === "Laptop" ? <Mumbai/>: ""
        }
        {
          showDetails === "Mobile" ? <Delhi/>: ""
        }
        {
          showDetails === "AC" ? <Pune/>: ""
        }
        {
          showDetails === "TV" ? <Pune/>: ""
        }
      </div>
    </div>

  )
}

export default About2