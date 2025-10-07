import React, { useState } from 'react'
import spelmanstudentexchangelogo from '/src/assets/TheSpelmanExchangeLogo.png'

const Header = ({ onSearch }) => {

  const [searchValue, setSearchValue] = useState("")

  const handleChange = (e) => {
    setSearchValue(e.target.value)
    if (onSearch) {
      onSearch(e.target.value)
    }
    if (typeof onSearch === 'function') {
      onSearch(e.target.value)
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
  }
  
  return (
    <div style={{display: 'flex', flexDirection: 'row', justifyContent: 'space-between'}}>
        <img src={spelmanstudentexchangelogo} style={{height: "150px", width:"150px"}}></img>
        <form id="my-input2" style={{marginTop: '45px'}} onSubmit={handleSubmit}>
          <label>Search </label>
          <input
          id="my-input"
          type="search"
          value={searchValue}
          onChange={handleChange}
          placeholder='Search services'
          />
          <button>Submit</button>
        </form>
    </div>
  )
}

export default Header