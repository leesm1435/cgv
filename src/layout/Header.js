import React from 'react'
import '../style/Reset.css'
import '../style/header.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons'
import { faUser } from '@fortawesome/free-solid-svg-icons'
import { Link } from 'react-router-dom';

export default function Header() {
  return (
    <>
      <header>
    <h1>
      <Link to="/cgv/" title="">
        <img src="/images/CGV.png" alt='로고'/>
      </Link>
    </h1>
    <nav className="gnb">
      <ul>
        <li>
          <Link to="/movies">상영정보</Link>
          <ul className="sub">
            <li>
              <Link to="submenu">서브메뉴</Link>
            </li>
            <li><Link to="submenu">서브메뉴</Link></li>
            <li><Link to="submenu">서브메뉴</Link></li>
          </ul>
      </li>
      <li>
        <Link to="예매">예매</Link>
        <ul className="sub">
          <li><Link to="submenu">서브메뉴</Link></li>
          <li><Link to="submenu">서브메뉴</Link></li>
          <li><Link to="submenu">서브메뉴</Link></li>
        </ul>
      </li>
      <li>
        <Link to="/theaters">극장</Link>
        <ul className="sub">
          <li><Link to="/theaters">전체 상영관</Link></li>
          <li><Link to="/theaters/special">특별관</Link></li>
          <li><Link to="submenu">서브메뉴</Link></li>
        </ul>
      </li>
      <li>
        <Link to="/store">스토어</Link>
        <ul className="sub">
          <li><Link to="submenu">서브메뉴</Link></li>
          <li><Link to="submenu">서브메뉴</Link></li>
          <li><Link to="submenu">서브메뉴</Link></li>
        </ul>
      </li>
      <li>
        <Link to="이벤트">이벤트</Link>
        <ul className="sub">
          <li><Link to="/notice">공지사항</Link></li>
          <li><Link to="submenu">서브메뉴</Link></li>
          <li><Link to="submenu">서브메뉴</Link></li>
        </ul>
      </li>
    </ul>
  </nav>
      {/* //////////////////////////////// */}

  <ul className="lnb">
    <li><Link to="/login">로그인</Link></li>
    <li><Link to="/join">회원가입</Link></li>
    <li><Link to="고객센터">고객센터</Link></li>
  </ul>
      {/* //////////////////////////////// */}
    <div className='iconBox'>
      <div className="searchbox">
        <Link to="/search"> 
          <FontAwesomeIcon icon={faMagnifyingGlass} />
        </Link>
        <input type="text" id="search" />
      </div>
      <Link to="/ticketinfo">
        <FontAwesomeIcon icon={faUser} />
      </Link>
    </div>
    </header>
    </>
  )
}
      