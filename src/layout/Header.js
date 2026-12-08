import React, { useState } from 'react'
import '../style/Reset.css'
import '../style/header.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faMagnifyingGlass, faUser, faXmark, faBars } from '@fortawesome/free-solid-svg-icons'
import { Link } from 'react-router-dom';

export default function Header() {

  // 검색창 열림 / 닫힘 상태
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <>
      <header>
        <h1>
          <Link to="/cgvbuild/" title="">
            <img src={`${process.env.PUBLIC_URL}/images/CGV.png`} alt='로고' />
          </Link>
        </h1>

        <nav className="gnb">
            <button
              type="button"
              className='mobileSearchBar'
              onClick={() => setSearchOpen(!searchOpen)}
              aria-label="검색창 열기 및 닫기"
            >
              <FontAwesomeIcon
                icon={searchOpen ? faXmark : faMagnifyingGlass}
              />
            </button>
            {/* 모바일/ 테블릿 검색 */}
          <ul>
            <li>
              <Link to="/movies">상영정보</Link>
              <ul className="sub">
                <li><Link to="submenu">영화</Link></li>
                <li><Link to="submenu">ICECON</Link></li>
              </ul>
            </li>

            <li>
              <Link to="예매">예매</Link>
              <ul className="sub">
                <li><Link to="submenu">영화예매</Link></li>
              </ul>
            </li>

            <li>
              <Link to="/theaters">극장</Link>
              <ul className="sub">
                <li><Link to="/theaters">전체 상영관</Link></li>
                <li><Link to="/theaters/special">특별관</Link></li>
                <li><Link to="submenu">프리미엄관</Link></li>
              </ul>
            </li>

            <li>
              <Link to="/store">스토어</Link>
              <ul className="sub">
                <li><Link to="/store">매점</Link></li>
                <li><Link to="submenu">굿즈</Link></li>
                <li><Link to="submenu">영화관람권</Link></li>
              </ul>
            </li>

            <li>
              <Link to="이벤트">정보</Link>
              <ul className="sub">
                <li><Link to="/notice">공지사항</Link></li>
                <li><Link to="submenu">이벤트</Link></li>
                <li><Link to="submenu">시사회</Link></li>
              </ul>
            </li>
          </ul>
        </nav>

        <ul className="lnb">
          <li><Link to="/login">로그인</Link></li>
          <li><Link to="/join">회원가입</Link></li>
          <li><Link to="고객센터">고객센터</Link></li>
        </ul>

        <div className='iconBox'>

          {/* 검색 영역 */}
          <div className={`searchbox ${searchOpen ? 'active' : ''}`}>

            <input
              type="text"
              id="search"
              placeholder="검색어를 입력하세요."
            />

            <button
              type="button"
              className='desktopSearchBar'
              onClick={() => setSearchOpen(!searchOpen)}
              aria-label="검색창 열기 및 닫기"
            >
              <FontAwesomeIcon
                icon={searchOpen ? faXmark : faMagnifyingGlass}
              />
            </button>

          </div>

          <Link to="/ticketinfo">
            <FontAwesomeIcon icon={faUser} />
            <FontAwesomeIcon icon={faBars} />
          </Link>

        </div>
      </header>
    </>
  )
}