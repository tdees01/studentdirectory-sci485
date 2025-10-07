import React from 'react'

const ProviderCard = ({ provider, onContact }) => {
  
  return (
    <div>
      <div style={{marginTop: '60px'}}>
        <img src={provider.image} alt={provider.name || 'Provider'} style={{width: 200, height:100, objectFit: 'cover', borderRadius: '4px' }}/>
        <h3>{provider.name}</h3>
        <p>{provider.service}</p>
        <p>{provider.price}</p>
        <button style={{
          marginTop: '0.5rem',
          padding: '0.5rem 1rem',
          borderRadius: '4px',
          marginBottom: '20px'
        }} onClick={() => onContact(provider)}>Contact</button>
      </div>
    </div>
  )
}

export default ProviderCard