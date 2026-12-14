import React from 'react';
import {Link} from 'react-router-dom';
import '../../style/admin/AdminNav.css'



function Nav() {
  return (
    <>
      <nav className='sideNav'>
        <ul>
          <li><Link to="/">영화관리</Link></li>
          <li><Link to="/admin/theaterManage">극장관리</Link></li>
          <li><Link to="/admin/noticeManage">공지사항</Link></li>
        </ul>
      </nav>
    </>
  )
}

export default Nav