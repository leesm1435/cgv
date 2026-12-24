import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../style/Footer.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronUp, faChevronDown } from '@fortawesome/free-solid-svg-icons';
import { faFacebookF, faInstagram, faThreads } from '@fortawesome/free-brands-svg-icons';

export default function Footer() {
  const [isInfoOpen, setIsInfoOpen] = useState(false);
  // [추가] PC 패밀리사이트 드롭업(위로 펼침) 상태
  const [isFamilyOpen, setIsFamilyOpen] = useState(false);

  return (
    <footer>
      <div className="f_inner">
        <div className="f_left">
          {/* 푸터 내비게이션 */}
          <nav>
            <ul className="f_lnb">
              <li><Link to="/">이용약관</Link></li>
              <li><Link to="/"><span className='footer_pp'>개인정보처리방침</span></Link></li>
              <li><Link to="/">청소년보호정책</Link></li>
              <li><Link to="/">위치기반서비스이용약관</Link></li>
              <li><Link to="/">채용</Link></li>
              <li><Link to="/">제휴/광고문의</Link></li>
            </ul>
          </nav>

          <div className="f_info_wrap">
            {/* 로고 이미지 + 모바일 사업자정보 토글 버튼 */}
            <div className="f_logo_box">
              <Link to="/" className="logo">
                <img src={`${process.env.PUBLIC_URL}/images/Logo.png`} alt="CGV" />
              </Link>
              <button
                type="button"
                className="btn_info_toggle"
                aria-expanded={isInfoOpen}
                aria-label="사업자정보 보기"
                onClick={() => setIsInfoOpen((prev) => !prev)}
              >
                <FontAwesomeIcon
                  icon={isInfoOpen ? faChevronUp : faChevronDown}
                  aria-hidden="true"
                />
              </button>
            </div>

            {/* PC·태블릿용 카피라이트 */}
            <address className={isInfoOpen ? 'is-open' : ''}>
              <p>(04377)서울특별시 용산구 한강대로 23길 55, 아이파크몰 6층(한강로동) | 대표이사 : 000</p>
              <p>사업자등록번호 : 000-00-00000 | 대표이메일 : cjcgvmaster@cj.net</p>
              <p className="copyright copyright_pc">Copyright© by CGV, All rights reserved.</p>
            </address>
          </div>

          {/* 모바일 하단 고정 카피라이트 */}
          <p className="copyright copyright_mobile">Copyright© by CGV, All rights reserved.</p>
        </div>

        <div className="f_right">
          {/* SNS 아이콘 */}
          <div className="sns">
            <Link to="https://www.facebook.com/CJCGV/?locale=ko_KR" target='blank'><FontAwesomeIcon icon={faFacebookF} aria-hidden="true" /></Link>
            <Link to="https://www.instagram.com/cgv_korea/?hl=ko" target='blank'><FontAwesomeIcon icon={faInstagram} aria-hidden="true" /></Link>
            <Link to="https://www.threads.com/@cgv_korea" target='blank'><FontAwesomeIcon icon={faThreads} aria-hidden="true" /></Link>
          </div>

          {/* .f_family_wrap으로 감싸서 버튼과 목록을 위쪽으로 위치 고정 */}
          <div className="f_family_wrap">
            {/* isFamilyOpen 상태에 따라 is-open 클래스 토글 */}
            <div className={`family_site ${isFamilyOpen ? 'is-open' : ''}`}>
              <ul className="family_group_list" id="familyList">
                <li className="family_group">
                  <strong className="group-title">CJ그룹</strong>
                  <ul>
                    <li><Link to="/">CJ주식회사</Link></li>
                  </ul>
                </li>

                <li className="family_group">
                  <strong className="group-title">식품 &amp; 식품서비스</strong>
                  <ul>
                    <li><Link to="/">CJ제일제당</Link></li>
                    <li><Link to="/">CJ푸드빌</Link></li>
                    <li><Link to="/">CJ프레시웨이</Link></li>
                  </ul>
                </li>

                <li className="family_group">
                  <strong className="group-title">생명공학</strong>
                  <ul>
                    <li><Link to="/">CJ제일제당 BIO사업부문</Link></li>
                  </ul>
                </li>

                <li className="family_group">
                  <strong className="group-title">물류 &amp; 신유통</strong>
                  <ul>
                    <li><Link to="/">CJ대한통운</Link></li>
                    <li><Link to="/">CJ대한통운 건설부문</Link></li>
                    <li><Link to="/">CJ올리브영</Link></li>
                    <li><Link to="/">CJ올리브네트웍스</Link></li>
                    <li><Link to="/">CJ ENM 커머스부문</Link></li>
                  </ul>
                </li>

                <li className="family_group">
                  <strong className="group-title">엔터테인먼트 &amp; 미디어</strong>
                  <ul>
                    <li><Link to="/">CJ ENM 엔터테인먼트부문</Link></li>
                    <li><Link to="/">CJ CGV</Link></li>
                  </ul>
                </li>
              </ul>
            </div>

            {/* [수정] 클릭 시 isFamilyOpen 토글 및 화살표 방향 전환 */}
            <button
              type="button"
              className="btn_family"
              aria-expanded={isFamilyOpen}
              aria-controls="familyList"
              onClick={() => setIsFamilyOpen((prev) => !prev)}
            >
              <span>family site</span>
              <FontAwesomeIcon
                icon={isFamilyOpen ? faChevronDown : faChevronUp}
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}