import React from 'react';
import {Link} from 'react-router-dom';
import '../../style/admin/nav.css';

function Nav() {
  return (
    <>
      liio.lo.;lo.
      <nav className='sideNav'>
        <ul>
          <li><Link to="/">영화관리</Link></li>
          <li><Link to="/theatersManage">극장관리</Link></li>
          <li><Link to="/noticeManage">공지사항</Link></li>
        </ul>
      </nav>
    </>
  )
}

export default Nav