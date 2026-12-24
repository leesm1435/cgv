
import React, { useEffect, useState } from 'react';
import '../style/Reset.css';
import '../style/header.css';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faMagnifyingGlass,
  faUser,
  faXmark,
  faBars,
  faChevronUp,
  faChevronDown
} from '@fortawesome/free-solid-svg-icons';

import { Link, useNavigate, useLocation } from 'react-router-dom';

// 메인 메뉴
const menus = [
  {
    title: '상영정보',
    to: '/movies',
    sub: [['전체영화', '/movies'], ['ICECON', 'submenu']]
  },
  {
    title: '예매',
    to: '/tickets',
    sub: [['영화예매', '/tickets']]
  },
  {
    title: '극장',
    to: '/theaters',
    sub: [
      ['전체 상영관', '/theaters'],
      ['특별관', '/theaters/special'],
      ['프리미엄관', '/theaters/special']
    ]
  },
  {
    title: '스토어',
    to: '/store',
    sub: [
      ['매점', '/store'],
      ['굿즈', 'submenu'],
      ['영화관람권', 'submenu']
    ]
  },
  {
    title: '이벤트',
    to: '/notice',
    sub: [
      ['공지사항', '/notice'],
      ['이벤트', '/notice'],
      ['시사회', '/404']
    ]
  },
];

// 로그인 / 회원가입 / 고객센터
const accountLinks = [
  ['로그인', '/login'],
  ['회원가입', '/join'],
  ['고객센터', '/notice']
];

// 메뉴 목록 컴포넌트
function MenuList({ openTitle, onToggle }) {
  return (
    <ul>
      {menus.map((menu) => (
        <li
          key={menu.title}
          className={openTitle === menu.title ? 'on' : ''}
        >
          <Link to={menu.to}>{menu.title}</Link>

          {onToggle && (
            <button
              type="button"
              className="toggle"
              onClick={() => onToggle(menu.title)}
              aria-expanded={openTitle === menu.title}
            >
              {menu.title}

              <FontAwesomeIcon
                icon={
                  openTitle === menu.title
                    ? faChevronUp
                    : faChevronDown
                }
              />
            </button>
          )}

          <ul className="sub">
            {menu.sub.map(([title, to], index) => (
              <li key={`${title}-${index}`}>
                <Link to={to}>{title}</Link>
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  );
}

// 헤더 컴포넌트
export default function Header() {
  const navigate = useNavigate();
  const location = useLocation();

  // 검색창 열림 / 닫힘
  const [searchOpen, setSearchOpen] = useState(false);

  // 맨 위로 버튼
  const [top, setTop] = useState(false);

  // 슬라이드 메뉴
  const [menuOpen, setMenuOpen] = useState(false);

  // 모바일 아코디언 메뉴
  const [openTitle, setOpenTitle] = useState(null);

  // 로그인 아이디
  const [username, setUsername] = useState(
    localStorage.getItem('username')
  );

  // 로그인 상태 갱신
  useEffect(() => {
    const updateUsername = () => {
      setUsername(localStorage.getItem('username'));
    };

    // 현재 페이지에서 로그인 상태 확인
    updateUsername();

    // 다른 탭에서 로그인 상태가 변경된 경우
    window.addEventListener('storage', updateUsername);

    return () => {
      window.removeEventListener('storage', updateUsername);
    };
  }, [location.pathname, location.key]);

  // 스크롤 이벤트
  useEffect(() => {
    const onScroll = () => {
      setTop(window.scrollY > 300);
    };

    window.addEventListener('scroll', onScroll);

    return () => {
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  // ESC 키로 메뉴 닫기
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  // 모바일 메뉴 토글
  const toggleMenu = (title) => {
    setOpenTitle(openTitle === title ? null : title);
  };

  // 로그아웃
  const handleLogout = (e) => {
    e.preventDefault();

    localStorage.removeItem('token');
    localStorage.removeItem('username');

    setUsername(null);
    setMenuOpen(false);

    alert('로그아웃되었습니다');

    navigate('/');
  };

  return (
    <>
      <header>
        {/* 로고 */}
        <h1>
          <Link to="/">
            <img
              src={`${process.env.PUBLIC_URL}/images/CGV.png`}
              alt="CGV 로고"
            />
          </Link>
        </h1>

        {/* 메인 메뉴 */}
        <nav className="gnb">
          <MenuList />
        </nav>

        {/* 로그인 / 회원가입 / 고객센터 */}
        <ul className="lnb">
          <li>
            {username ? (
              <Link to="/" onClick={handleLogout}>
                로그아웃
              </Link>
            ) : (
              <Link to="/login">
                로그인
              </Link>
            )}
          </li>

          <li>
            <Link to="/join">회원가입</Link>
          </li>

          <li>
            <Link to="/notice">공지사항</Link>
          </li>
        </ul>

        {/* 검색 / 사용자 정보 / 마이페이지 */}
        <div className="iconBox">

          {/* 검색 영역 */}
          <div className={`searchbox ${searchOpen ? 'active' : ''}`}>
            <input
              type="text"
              id="search"
              placeholder="검색어를 입력하세요."
            />

            <button
              type="button"
              className="desktopSearchBar"
              onClick={() => setSearchOpen(!searchOpen)}
              aria-label="검색창 열기 및 닫기"
            >
              <FontAwesomeIcon
                icon={searchOpen ? faXmark : faMagnifyingGlass}
              />
            </button>
          </div>

          {/* 로그인 아이디 */}
          {username && (
            <span className="userName">
              {username}님
            </span>
          )}

          {/* 마이페이지 */}
          <Link
            to="/ticketinfo"
            className="myPage"
            aria-label="예매 내역 확인"
          >
            <FontAwesomeIcon icon={faUser} />
          </Link>

          {/* 모바일 메뉴 버튼 */}
          <button
            type="button"
            className="menuBtn"
            onClick={() => setMenuOpen(true)}
            aria-label="메뉴 열기"
            aria-expanded={menuOpen}
          >
            <FontAwesomeIcon icon={faBars} />
          </button>
        </div>

        {/* 태블릿 / 모바일 슬라이드 메뉴 */}
        <div className={`sideMenu ${menuOpen ? 'open' : ''}`}>

          <div
            className="dim"
            onClick={() => setMenuOpen(false)}
          ></div>

          <nav
            className="panel"
            onClick={(e) => {
              if (e.target.closest('a')) {
                setMenuOpen(false);
              }
            }}
          >
            {/* 닫기 버튼 */}
            <button
              type="button"
              className="closeBtn"
              onClick={() => setMenuOpen(false)}
              aria-label="메뉴 닫기"
            >
              <FontAwesomeIcon icon={faXmark} />
            </button>

            {/* 로그인 / 회원가입 / 고객센터 */}
            <div className="menuAccount">
              {username ? (
                <>
                  <Link to="/" onClick={handleLogout}>
                    로그아웃
                  </Link>
                  <Link to="/join">회원가입</Link>
                  <Link to="/notice">고객센터</Link>
                </>
              ) : (
                accountLinks.map(([title, to]) => (
                  <Link key={title} to={to}>
                    {title}
                  </Link>
                ))
              )}
            </div>

            {/* 모바일 검색 */}
            <form
              className="menuSearch"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="text"
                placeholder="검색어를 입력하세요."
                aria-label="검색어"
              />

              <button type="submit" aria-label="검색">
                <FontAwesomeIcon icon={faMagnifyingGlass} />
              </button>
            </form>

            {/* 메뉴 목록 */}
            <MenuList
              openTitle={openTitle}
              onToggle={toggleMenu}
            />
          </nav>
        </div>

        {/* 맨 위로 버튼 */}
        {top && (
          <button
            className="topBtn"
            onClick={() => {
              window.scrollTo({
                top: 0,
                behavior: 'smooth'
              });
            }}
          >
            ↑
          </button>
        )}
      </header>
    </>
  );
}
