import React from 'react'

const ServiceCard = ({ category, onClick }) => {

  return (
    <div style={{display: 'inline-flex', flexDirection: "row", justifyContent: 'space-between', margin: '20px'}}>
      <div onClick={onClick} style={{display: 'flex', flexDirection: 'row', gap: '10px', width: '175px', border: '3px solid #006fa8', textAlign: 'center', paddingLeft: '10px', borderRadius: '4px', borderColor: '#006fa8', backgroundColor: '#99ddff', gridRow: '1 / span 2', justifyContent: 'center'}}>
        <h3>{category.name}</h3>
        <p>{category.icon}</p>
      </div>
    </div>
  )
}

export default ServiceCard