import React from 'react'
import '../style/NonMember.css'
import { Link, useNavigate } from "react-router-dom";
import { faAngleRight } from "@fortawesome/free-solid-svg-icons";
import { faAngleLeft } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

function NonMember() {
  const navigate = useNavigate();
  return (
    <>
      <main>
        <section className='nonmemberPage_wrap'>
          <h1>비회원 예매</h1>
          <button className="NMP_backPage" onClick={() => navigate(-1)}>
            <FontAwesomeIcon icon={faAngleLeft} />
          </button>
          <form>
            <div className='NMP_name'>
              <label htmlFor='NMP_nameBox' className='NMP_nameBox_label'>이름</label>
              <input 
                type='text'
                name='name'
                id='NMP_nameBox'
                placeholder='이름을 입력해주세요.'
              />
            </div>

            <div className='NMP_birth'>
              <label htmlFor='NMP_birthBox' className='NMP_birthBox_label'>생년월일</label>
              <input 
                type='text'
                name='birth'
                id='NMP_birthBox'
                placeholder='20260101.'
              />
            </div>

            <div className='NMP_tel'>
              <label htmlFor='NMP_telBox' className='NMP_telBox_label'>전화번호</label>
              <input 
                type='text'
                name='tel'
                id='NMP_telBox'
                placeholder='01012345678'
              />
            </div>

            <div className='NMP_pw'>
              <label htmlFor='NMP_pwBox' className='NMP_pwBox_label'>비밀번호</label>
              <input 
                type='password'
                name='pw'
                id='NMP_pwBox'
                placeholder='숫자 4자리'
              />
            </div>

            <div className='NMP_info_wrap'>
              <div className='NMP_terms_wrap'>
                <input type="checkbox" id='NMP_terms'/>
                <label htmlFor='NMP_terms'>서비스 이용약관 동의(필수)</label>
                <span><FontAwesomeIcon icon={faAngleRight} /></span>
              </div>

              <div className='NMP_privacy_wrap'>
                <input type="checkbox" id='NMP_privacy'/>
                <label htmlFor='NMP_privacy'>개인정보 수집 및 이용 동의(필수)</label>
                <span><FontAwesomeIcon icon={faAngleRight} /></span>
              </div>
            </div>
            <button type="submit">비회원 예매</button>
          </form>
        </section>
      </main>
    </>
  )
}

export default NonMember