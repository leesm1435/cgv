
import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import '../../style/admin/AdminHeader.css'

function AdminHeader() {
  const [admin, setAdmin] = useState(localStorage.getItem('name'));

  const navigate = useNavigate();

  // 로그인 상태 확인
  useEffect(() => {
    const checkLogin = () => {
      setAdmin(localStorage.getItem('name'));
    };

    window.addEventListener('storage', checkLogin);
    window.addEventListener('adminLogin', checkLogin);

    return () => {
      window.removeEventListener('storage', checkLogin);
      window.removeEventListener('adminLogin', checkLogin);
    };
  }, []);

  // 로그아웃
  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('name');

    setAdmin(null);

    navigate('/admin');
  }

  return (
    <>
      <header className='adminHeader'>
        <Link to={admin ? '/admin/moviemanage' : '/admin'} title='관리자 메인'>
          <img
            src={`${process.env.PUBLIC_URL}/images/CGV.png`}
            alt='CGV 로고'
          />
        </Link>

        <div className='AdminUser'>
          {
            admin
              ? (
                  <div>
                    <span>{admin}님</span>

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
