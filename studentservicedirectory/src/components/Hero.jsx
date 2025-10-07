import React from 'react'


const Hero = (props) => {
  return (
    <div style={{textAlign: 'center'}}>
      <h1>{props.title}</h1>
      <h3>{props.subtitle}</h3>
    </div>
  )
}

export default Hero