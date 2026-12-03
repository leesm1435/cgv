import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "../style/Login.css";
import { faAngleLeft } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

function Login() {
  const navigate = useNavigate();

  return (
    <>
      <main>
        <section className="LP_wrap">
          <h1 className="LP_h1">로그인페이지</h1>
          <button className="LP_backPage" onClick={() => navigate(-1)}>
            <FontAwesomeIcon icon={faAngleLeft} />
        </button>

          <form>
            <h2 className="LP_h2">로그인</h2>

            <label className="LP_labelId" htmlFor="LP_idBox">아이디</label>
            <input
              id="LP_idBox"
              type="text"
              name="userId"
              placeholder="아이디를 입력해주세요"
              required
            />

            <label className="LP_labelPw" htmlFor="LP_pwBox">비밀번호</label>
            <input
              id="LP_pwBox"
              type="password"
              name="password"
              placeholder="비밀번호를 입력해주세요."
              required
            />

            <div className="save_idWrap">
              <input type="checkbox" id="save_id" />
              <label htmlFor="save_id">아이디 저장</label>
            </div>

            <button type="submit">로그인</button>

            <ul className="LP_accountLink">
              <li><Link to="/join">회원가입</Link></li>
              <li><Link to="/findid">아이디 찾기</Link></li>
              <li><Link to="/findpassword">비밀번호 찾기</Link></li>
            </ul>

            <Link to="/nonmember">비회원으로 예매하기</Link>

            {/* 간편 로그인 */}
            <div className="LP_easyTitle">
              <span></span>
              <p>간편 로그인</p>
              <span></span>
            </div>

            <ul className="LP_easyList">
              <li>
                <button type="button" className="LP_naver"><img src={`/images/naver_btn.png`} /></button>
              </li>

              <li>
                <button type="button" className="LP_kakao"><img src={`/images/kakao_btn.png`} /></button>
              </li>

              <li>
                <button type="button" className="LP_google"><img src={`/images/google_btn.png`} /></button>
              </li>
            </ul>
          </form>
        </section>
      </main>
    </>
  );
}

export default Login;
