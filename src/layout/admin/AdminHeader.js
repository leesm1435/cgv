
import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import '../../style/admin/AdminHeader.css'

function AdminHeader() {

  // 로그인 상태 (0: 로그아웃, 1: 로그인)
  const [isLogin, setIsLogin] = useState(1);

  // 로그아웃 함수
  const handleLogout = () => {
    setIsLogin(0);
  }

  return (
    <>
      <header className='adminHeader'>

        <Link to="/cgvbuild/admin" title="">
          <img src={`${process.env.PUBLIC_URL}/images/CGV.png`} alt='로고' />
        </Link>

        <div className='AdminUser'>

          {
            isLogin === 1?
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
              :null
          }

        </div>

      </header>
    </>
  )
}

export default AdminHeader
