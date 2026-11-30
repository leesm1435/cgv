import React from 'react'
import '../style/Theaters.css'
import TheatersAll from './TheatersAll'
import TheatersSpecial from './TheatersSpecial'
function Theaters() {
  return (
    <div className='theaters'>
      <ul>
        <li>
          <button>전체 극장</button>
        </li>
        <li>
          <button>특별관</button>
        </li>
      </ul>
      {/* <TheatersAll/> */}
      <TheatersSpecial/>
    </div>
  )
}

export default Theaters