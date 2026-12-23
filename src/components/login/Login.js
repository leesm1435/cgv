import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Login.css";
import axios from "axios";

function Login() {
  const [form, setForm] = useState({
    user_id: "",
    password: ""
  });

  const navigate = useNavigate();
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const item = await axios.post(
        "http://localhost:9070/login",
        form
      );

      // 로그인 정보 저장
      localStorage.setItem("token", item.data.token);
      localStorage.setItem("user_id", item.data.user_id);

      alert("로그인 성공");
      navigate("/");
    } catch (error) {
      console.log("로그인 오류:", error);

      setError(
        error.response?.data?.error ||
        "로그인 실패하였습니다."
      );
    }
  };

  return (
    <>
      <main>
        <section className="LP_wrap">
          <h1 className="LP_h1">로그인페이지</h1>

          <form onSubmit={handleSubmit}>
            <h2 className="LP_h2">로그인</h2>

            <label
              className="LP_labelId"
              htmlFor="LP_idBox"
            >
              아이디
            </label>

            <input
              id="LP_idBox"
              type="text"
              name="user_id"
              value={form.user_id}
              onChange={handleChange}
              placeholder="아이디를 입력해주세요"
              required
            />

            <label
              className="LP_labelPw"
              htmlFor="LP_pwBox"
            >
              비밀번호
            </label>

            <input
              id="LP_pwBox"
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="비밀번호를 입력해주세요."
              required
            />

            <div className="save_idWrap">
              <input type="checkbox" id="save_id" />
              <label htmlFor="save_id">
                아이디 저장
              </label>
            </div>

            {error && (
              <p style={{ color: "red" }}>
                {error}
              </p>
            )}

            <button type="submit">
              로그인
            </button>

            <ul className="LP_accountLink">
              <li>
                <Link to="/join">회원가입</Link>
              </li>

              <li>
                <Link to="/findid">아이디 찾기</Link>
              </li>

              <li>
                <Link to="/findpassword">
                  비밀번호 찾기
                </Link>
              </li>
            </ul>

            <Link to="/nonmember">
              비회원으로 예매하기
            </Link>

            {/* 간편 로그인 */}
            <div className="LP_easyTitle">
              <span></span>
              <p>간편 로그인</p>
              <span></span>
            </div>

            <ul className="LP_easyList">
              <li>
                <button
                  type="button"
                  className="LP_naver"
                >
                  <img
                    src={`${process.env.PUBLIC_URL}/images/naver_btn.png`}
                    alt="네이버 로그인"
                  />
                </button>
              </li>

              <li>
                <button
                  type="button"
                  className="LP_kakao"
                >
                  <img
                    src={`${process.env.PUBLIC_URL}/images/kakao_btn.png`}
                    alt="카카오 로그인"
                  />
                </button>
              </li>

              <li>
                <button
                  type="button"
                  className="LP_google"
                >
                  <img
                    src={`${process.env.PUBLIC_URL}/images/google_btn.png`}
                    alt="구글 로그인"
                  />
                </button>
              </li>
            </ul>
          </form>
        </section>
      </main>
    </>
  );
}

export default Login;