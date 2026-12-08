import React from 'react'
import { Link } from 'react-router-dom'

function AdminLogin() {
  return (
    <>
      <main>
        <h1>관리자 로그인</h1>
        <form>
          <div className='adminNum'>
            <label htmlFor='eNumBox'>사원번호</label>
            <input type='text' id='eNumBox' placeholder='사원번호를 입력하세요' />
          </div>
          <div className='adminPassword'>
            <label htmlFor='adminPwBox'>비밀번호</label>
            <input type='text' id='adminPwBox' placeholder='비밀를 입력하세요' />
          </div>
          <div className='adminENumSave'>
            <input type='checkbox' id='eNumSave' />
            <label htmlFor='eNumSave'>사원번호 저장</label>
          </div>

          <Link to={"/cgvbuild/admin/reqeust"}>관리자 권한요청</Link>
          <button type='submit'>인증하기</button>
        </form>
      </main>
    </>
  )
}

export default AdminLogin