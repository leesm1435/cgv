import React from 'react'
import { NavLink, Outlet } from 'react-router-dom'
import '../style/Theaters.css'

function Theaters() {
  return (
    <div className='theaters'>
      <ul>
        <li>
          <NavLink to='/theaters' end>전체 극장</NavLink>
        </li>
        <li>
          <NavLink to='/theaters/special'>특별관</NavLink>
        </li>
      </ul>

      {/* 주소에 맞는 컴포넌트(TheatersAll / TheatersSpecial)가 여기에 나옵니다 */}
      <Outlet />
    </div>
  )
}

export default Theaters