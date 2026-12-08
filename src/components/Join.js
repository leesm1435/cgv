
import React from 'react'
import '../style/Join.css'
import { faAngleRight } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

function Join() {
  return (
    <>
      <main>
        <section className='JP_wrap'>
          <h1 className='JP_h1'>회원가입</h1>

          <form>
            {/* 아이디 박스 */}
            <div className='JP_idBoxWrap'>
              <label htmlFor='JP_id'>아이디</label>
              <input
                type='text'
                id='JP_id'
                name='id'
                placeholder='아이디를 입력해주세요'
              />
              <button type='button' className='JP_checkid'>
                중복확인
              </button>
            </div>

            {/* 비밀번호 박스 */}
            <div className='JP_pwBoxWrap'>
              <label htmlFor='JP_pw'>비밀번호</label>
              <input
                type='password'
                id='JP_pw'
                name='pw'
                placeholder='비밀번호를 입력해주세요'
              />
            </div>

            {/* 비밀번호 확인 박스 */}
            <div className='JP_pwReBoxWrap'>
              <label htmlFor='JP_pwRe'>비밀번호 확인</label>
              <input
                type='password'
                id='JP_pwRe'
                name='pwRe'
                placeholder='비밀번호를 한번 더 입력해주세요'
              />
            </div>

            {/* 이름 박스 */}
            <div className='JP_nameBoxWrap'>
              <label htmlFor='JP_name'>이름</label>
              <input
                type='text'
                id='JP_name'
                name='name'
                placeholder='이름을 입력해주세요'
              />
            </div>

            {/* 생년월일 박스 */}
            <div className='JP_birthBoxWrap'>
              <label htmlFor='JP_birth'>생년월일</label>
              <input
                type='text'
                id='JP_birth'
                name='birth'
                placeholder='생년월일을 입력해주세요'
              />
            </div>

            {/* 전화번호 박스 */}
            <div className='JP_telBoxWrap'>
              <label htmlFor='JP_tel'>전화번호</label>
              <input
                type='text'
                id='JP_tel'
                name='tel'
                placeholder='전화번호를 입력해주세요'
              />
            </div>

            {/* 정보 이용 및 수신 동의 */}
            <div className='JP_info_wrap'>

              {/* 서비스 이용약관 동의 */}
              <div className='JP_terms_wrap'>
                <input type="checkbox" id='JP_terms' />
                <label htmlFor='JP_terms'>
                  서비스 이용약관 동의(필수)
                </label>
                <span>
                  <FontAwesomeIcon icon={faAngleRight} />
                </span>
              </div>

              {/* 개인정보 수집 및 이용 동의 */}
              <div className='JP_privacy_wrap'>
                <input type="checkbox" id='JP_privacy' />
                <label htmlFor='JP_privacy'>
                  개인정보 수집 및 이용 동의(필수)
                </label>
                <span>
                  <FontAwesomeIcon icon={faAngleRight} />
                </span>
              </div>

              {/* 개인정보의 제 3자 제공 */}
              <div className='JP_thirdParty_wrap'>
                <input type="checkbox" id='JP_thirdParty' />
                <label htmlFor='JP_thirdParty'>
                  개인정보의 제 3자 제공(필수)
                </label>
                <span>
                  <FontAwesomeIcon icon={faAngleRight} />
                </span>
              </div>

              {/* 이벤트 및 정보 수신 선택 */}
              <div className='JP_marketing_wrap'>
                <input type="checkbox" id='JP_marketing' />
                <label htmlFor='JP_marketing'>
                  이벤트 및 정보 수신 선택(선택)
                </label>
                <span>
                  <FontAwesomeIcon icon={faAngleRight} />
                </span>
              </div>

              {/* 모두 동의하기 */}
              <div className='JP_acceptAll_wrap'>
                <input type="checkbox" id='JP_acceptAll' />
                <label htmlFor='JP_acceptAll'>
                  모두 동의하기
                </label>
              </div>

              {/* 회원가입 버튼 */}
              <button type='submit' className='JP_joinBtn'>
                회원가입
              </button>
            </div>

            {/* 빠른 회원가입 제목 */}
            <div className="JP_easyTitle">
              <span></span>
              <p>빠른 회원가입</p>
              <span></span>
            </div>

            {/* 간편 회원가입 버튼 */}
            <ul className="JP_easyList">
              <li>
                <button type="button" className="JP_naver">
                  <img
                    src={`${process.env.PUBLIC_URL}/images/naver_btn.png`}
                    alt="네이버 회원가입"
                  />
                </button>
              </li>

              <li>
                <button type="button" className="JP_kakao">
                  <img
                    src={`${process.env.PUBLIC_URL}/images/kakao_btn.png`}
                    alt="카카오 회원가입"
                  />
                </button>
              </li>

              <li>
                <button type="button" className="JP_google">
                  <img
                    src={`${process.env.PUBLIC_URL}/images/google_btn.png`}
                    alt="구글 회원가입"
                  />
                </button>
              </li>
            </ul>

          </form>
        </section>
      </main>
    </>
  )
}

export default Join
