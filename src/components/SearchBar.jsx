import { useState } from 'react'
import '../App.css'

function SearchBar(props) {

    return (
        <div className="search-bar">
            <input className="search-input"
                type="text" value={props.city}
                onChange={e => props.setCity(e.target.value)} 
                onKeyDown={e => {
                    if(e.key === 'Enter'){
                        props.handleSearch()
                    }
                }}
                placeholder="Enter city">
            </input>
            <button className="search-button" onClick={props.handleSearch} disabled={!props.city}>Get Weather</button>
        </div>
    )
}

export default SearchBar
