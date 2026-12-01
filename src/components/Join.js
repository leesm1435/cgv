import React from 'react'
import '../style/Join.css'

function Join() {
  return (
    <>
      <main>
        <section className='JP_wrap'>
          <h1 className='JP_h1'>회원가입</h1>
          <form className='JP_form'>
            {/* 아이디 박스 */}
            <div className='JP_idBoxWrap'>
              <label htmlFor='JP_id'>아이디</label>
              <input type='text' id='JP_id' name='id' placeholder='아이디를 입력해주세요' />
              <button type='button' className='JP_checkid'>중복확인</button>
            </div>

            {/* 비밀번호 박스 */}
            <div className='JP_pwBoxWrap'>
              <label htmlFor='JP_pw'>비밀번호</label>
              <input type='password' id='JP_pw' name='pw' placeholder='비밀번호를 입력해주세요' />
            </div>

            {/* 비밀번호 확인 박스 */}
            <div className='JP_pwReBoxWrap'>
              <label htmlFor='JP_pwRe'>비밀번호 확인</label>
              <input type='password' id='JP_pwRe' name='pwRe' placeholder='비밀번호를 한번 더 입력해주세요' />
            </div>

            {/* 이름 박스 */}
            <div className='JP_nameBoxWrap'>
              <label htmlFor='JP_name'>이름</label>
              <input type='text' id='JP_name' name='name' placeholder='이름을 입력해주세요' />
            </div>

            {/* 생년월일 박스 */}
            <div className='JP_birthBoxWrap'>
              <label htmlFor='JP_birth'>생년월일</label>
              <input type='text' id='JP_birth' name='birth' placeholder='생년월일 입력해주세요' />
            </div>

          </form>
        </section>
      </main>
    </>
  )
}

export default Join