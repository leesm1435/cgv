
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import '../../style/admin/AdminLogin.css'

function AdminLogin() {
  const [eNum, setEnum] = useState('');
  const [pw, setPw] = useState('');
  const navigate = useNavigate();

const handleSubmit = (e) => {
  e.preventDefault();

  // ==================== 테스트용 로그인 코드 시작 ====================

  void (
    eNum === 'admin' && pw === '1111'
      ? (
          sessionStorage.setItem('adminLogin', 'true'),
          window.dispatchEvent(new Event('adminLogin')),
          navigate('/admin/moviemanage')
        )
      : alert('사원번호 또는 비밀번호가 일치하지 않습니다')
  );

  // ==================== 테스트용 로그인 코드 끝 ====================
}

  return (
    <>
      <main>
        <section className='adminLoginPage'>
          <h1>관리자 로그인</h1>

          <form onSubmit={handleSubmit}>
            <div className='adminNum'>
              <label htmlFor='eNumBox'>사원번호</label>
              <input
                type='text'
                id='eNumBox'
                name='eNum'
                value={eNum}
                onChange={(e) => setEnum(e.target.value)}
                placeholder='사원번호를 입력하세요'
              />
            </div>

            <div className='adminPassword'>
              <label htmlFor='adminPwBox'>비밀번호</label>
              <input
                type='password'
                id='adminPwBox'
                name='pw'
                value={pw}
                onChange={(e) => setPw(e.target.value)}
                placeholder='비밀번호를 입력하세요'
              />
            </div>

            <div className='adminENumSave'>
              <input type='checkbox' id='eNumSave' />
              <label htmlFor='eNumSave'>사원번호 저장</label>
            </div>

            <button type='submit'>인증하기</button>

            <Link to='/admin/request'>관리자 권한요청</Link>
          </form>
        </section>
      </main>
    </>
  )
}

export default AdminLogin
