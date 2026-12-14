
import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import '../../style/admin/AdminNav.css'

function Nav() {
  const location = useLocation();

  // 사이드바 숨기기
  const hideNav = [
    '/admin',
    '/admin/request'
  ];

  if(hideNav.includes(location.pathname)) {
    return null;
  }

  return (
    <>
      <nav className='sideNav'>
        <ul>
          <li>
            <NavLink to="/admin/moviemanage">
              영화관리
            </NavLink>
          </li>
          <li>
            <NavLink to="/admin/theaterManage">
              극장관리
            </NavLink>
          </li>
          <li>
            <NavLink to="/admin/noticeManage">
              공지사항
            </NavLink>
          </li>
        </ul>
      </nav>
    </>
  )
}

export default Nav
