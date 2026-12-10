import React from 'react'
import '../../style/admin/AdminRequest.css'
import { useNavigate } from 'react-router-dom'

function AdminRequest() {

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('관리자 권한 요청이 완료되었습니다.');

    navigate('/admin');
  }

  return (
    <>
      <main>
        <section className='adminRequestPage'>
          <h1>관리자 권한요청</h1>
          <form onSubmit={handleSubmit}>
            <div className='AR_name'>
              <label htmlFor='AR_nameBox'>사원명</label>
              <input type='text' id='AR_nameBox' placeholder='이름을 입력해주세요.' />
            </div>

            <div className='AR_eNum'>
              <label htmlFor='AR_eNumBox'>사원번호</label>
              <input type='text' id='AR_eNumBox' placeholder='사원번호를 입력하세요' />
            </div>

            <div className='AR_pw'>
              <label htmlFor='AR_pwBox'>비밀번호</label>
              <input type='password' id='AR_pwBox' placeholder='사용할 비밀번호를 입력하세요' />
            </div>

            <button type='submit'>요청하기</button>
          </form>
        </section>
      </main>
    </>
  )
}

export default AdminRequest