import React, { useEffect, useState } from 'react'
import '../style/Reset.css'
import '../style/header.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faMagnifyingGlass, faUser, faXmark, faBars, faChevronUp, faChevronDown } from '@fortawesome/free-solid-svg-icons'
import { Link, useNavigate } from 'react-router-dom';

// 메인 메뉴 (상단 메뉴와 슬라이드 메뉴에서 같이 사용)
const menus = [
  { title: '상영정보', to: '/movies', sub: [['전체영화', '/movies'], ['ICECON', 'submenu']] },
  { title: '예매', to: '/tickets', sub: [['영화예매', '/tickets']] },
  { title: '극장', to: '/theaters', sub: [['전체 상영관', '/theaters'], ['특별관', '/theaters/special'], ['프리미엄관', '/theaters/special']] },
  { title: '스토어', to: '/store', sub: [['매점', '/store'], ['굿즈', 'submenu'], ['영화관람권', 'submenu']] },
  { title: '이벤트', to: '/notice', sub: [['공지사항', '/notice'], ['이벤트', '/notice'], ['시사회', '/404']] },
];
// const [logged, setLogged] = useState(false)

// 로그인 / 회원가입 / 고객센터 (상단과 슬라이드 메뉴에서 같이 사용)
const accountLinks = [['로그인', '/login'], ['회원가입', '/join'], ['고객센터', '고객센터']];

// onToggle 을 넘기면 모바일 아코디언용 버튼이 함께 만들어진다
function MenuList({ openTitle, onToggle }) {
  return (
    <ul>
      {menus.map((menu) => (
        <li key={menu.title} className={openTitle === menu.title ? 'on' : ''}>
          <Link to={menu.to}>{menu.title}</Link>
          {onToggle && (
            <button
              type="button"
              className="toggle"
              onClick={() => onToggle(menu.title)}
              aria-expanded={openTitle === menu.title}
            >
              {menu.title}
              <FontAwesomeIcon icon={openTitle === menu.title ? faChevronUp : faChevronDown} />
            </button>
          )}
          <ul className="sub">
            {menu.sub.map(([title, to]) => (
              <li key={title}><Link to={to}>{title}</Link></li>
            ))}
          </ul>
        </li>
      ))}
    </ul>

  )
}

export default function Header() {
  const navigate = useNavigate()
  // 검색창 열림 / 닫힘 상태
  const [searchOpen, setSearchOpen] = useState(false);

  // 맨 위로 버튼 (300px 이상 스크롤하면 표시)
  const [top, setTop] = useState(false);
  useEffect(() => {
    const onScroll = () => setTop(window.scrollY > 300);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // 슬라이드 메뉴 열림 / 닫힘 상태 (태블릿 / 모바일)
  const [menuOpen, setMenuOpen] = useState(false);

  // 모바일 아코디언에서 펼쳐진 메뉴
  const [openTitle, setOpenTitle] = useState(null);
  const toggleMenu = (title) => setOpenTitle(openTitle === title ? null : title);

  // ESC 키로 메뉴 닫기
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);
  const username = localStorage.getItem('username')
  const handleLogout=()=>{
    localStorage.removeItem('token')
    localStorage.removeItem('username')
    alert('로그아웃되었습니다')
    navigate('/')
  }
  return (
    <>
      <header>
        <h1>
          <Link to="/" title="">
            <img src={`${process.env.PUBLIC_URL}/images/CGV.png`} alt='로고' />
          </Link>
        </h1>

        <nav className="gnb">
          <MenuList />
        </nav>

        <ul className="lnb">
            <li>
              {
                username?
                (<Link to='/' onClick={handleLogout}>로그아웃</Link>):(<Link to='/login'>로그인</Link>)
            }

              </li>
            <li><Link to='/join'>회원가입</Link></li>
            <li><Link to='/notice'>공지사항</Link></li>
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

          <Link to="/ticketinfo" aria-label="예매 내역 확인">
            <FontAwesomeIcon icon={faUser} />
          </Link>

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
          <div className="dim" onClick={() => setMenuOpen(false)}></div>
          <nav
            className="panel"
            onClick={(e) => { if (e.target.closest('a')) setMenuOpen(false); }}
          >
            <button
              type="button"
              className="closeBtn"
              onClick={() => setMenuOpen(false)}
              aria-label="메뉴 닫기"
            >
              <FontAwesomeIcon icon={faXmark} />
            </button>

            <div className="menuAccount">
              {accountLinks.map(([title, to]) => (
                <Link key={title} to={to}>{title}</Link>
              ))}
            </div>

            {/* 태블릿 / 모바일 검색 */}
            <form className="menuSearch" onSubmit={(e) => e.preventDefault()}>
              <input
                type="text"
                placeholder="검색어를 입력하세요."
                aria-label="검색어"
              />
              <button type="submit" aria-label="검색">
                <FontAwesomeIcon icon={faMagnifyingGlass} />
              </button>
            </form>

            <MenuList openTitle={openTitle} onToggle={toggleMenu} />
          </nav>
        </div>
        {top && <button className="topBtn" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>↑</button>}
      </header>
    </>
  )
}