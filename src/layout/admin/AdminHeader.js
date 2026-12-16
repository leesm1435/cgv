
import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import '../../style/admin/AdminHeader.css'

function AdminHeader() {
  // ==================== 테스트용 로그인 상태 확인 시작 ====================

  const [isLogin, setIsLogin] = useState(
    sessionStorage.getItem('adminLogin') === 'true' ? 1 : 0
  );

  const navigate = useNavigate();

  useEffect(() => {
    const checkLogin = () => {
      setIsLogin(
        sessionStorage.getItem('adminLogin') === 'true' ? 1 : 0
      );
    };

    window.addEventListener('adminLogin', checkLogin);

    return () => {
      window.removeEventListener('adminLogin', checkLogin);
    };
  }, []);

  // ==================== 테스트용 로그인 상태 확인 끝 ====================


  // ==================== 테스트용 로그아웃 코드 시작 ====================

  const handleLogout = () => {
    sessionStorage.removeItem('adminLogin');
    setIsLogin(0);
    navigate('/admin');
  }

  // ==================== 테스트용 로그아웃 코드 끝 ====================

  return (
    <>
      <header className='adminHeader'>
        <Link to={isLogin===1 ? '/admin/moviemanage':'/admin'} title='관리자 메인'>
          <img
            src={`${process.env.PUBLIC_URL}/images/CGV.png`}
            alt='CGV 로고'
          />
        </Link>

        <div className='AdminUser'>
          {
            isLogin === 1
              ? (
                  <div>
                    <span>홍길동(관리자)</span>

                    <button
                      type='button'
                      className='logoutBtn'
                      onClick={handleLogout}
                    >
                      로그아웃
                    </button>
                  </div>
                )
              : null
          }
        </div>
      </header>
    </>
  )
}

export default AdminHeader
