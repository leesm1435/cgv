import React, { useState } from 'react';
import { Link } from "react-router-dom";
import '../style/Icecon.css';

const iceconItems = [
  {
    id: 1,
    img: '/images/Icecon01.png',
    badge: 'S',
    badgeType: 'big', // 큰 포스터 초록 뱃지용
    category: '# SPORTS',
    title: '2026 KBO 한국시리즈 4차전 - KT 위즈 vs 삼성 라이온즈',
    summary: '2026 신한 SOL KBO 포스트시즌\nCGV 극장 단독 생중계!',
    sub1: '가을야구의 피날레! <한국시리즈>',
    sub2: '트로피를 향한 최후의 승부,\n마지막까지 뜨겁게 CGV에서 함께 응원하자!',
  },
  {
    id: 2,
    img: '/images/Icecon04.png',
    badge: 'C',
    badgeType: 's01',
    category: '# CONCERT',
    title: 'THE RETURN  in Cinemas',
    summary: '투피엠 콘서트 "더 리턴" 인 시네마 공개!',
    sub1: '10년만에 다시 돌아온 2PM의 <더 리턴>',
    sub2: '지금 바로 CGV에서 단독 개봉합니다!',
  },
  {
    id: 3,
    img: '/images/Icecon03.png',
    badge: 'C',
    badgeType: 's01',
    category: '# CONCERT',
    title: 'TOUCHED CONCERT HIGHLIGHT 4 THE MOVIE',
    summary: '터치드 콘서트 [하이라이프 포] : 더 무비',
    sub1: '작년에 이어 앵콘으로 돌아온 터치드! 하이라이트로 다시 만나보세요!',
    sub2: '2026.08.26 CGV 단독개봉',
  },
  {
    id: 4,
    img: '/images/Icecon02.png',
    badge: 'M',
    badgeType: 's02',
    category: '# MUSICAL',
    title: 'The Sorrows of Young Werther : 뮤지컬 베르데르',
    summary: '여전히 당신을 기다립니다.. 규현 x 이지혜',
    sub1: '5년만에 재개봉하는 뮤지컬 베르데르 다시 만나보세요.',
    sub2: '20주년 LIVE 공연실황 2021.05.05 CGV 개봉!',
  },
  {
    id: 5,
    img: '/images/Icecon05.png',
    badge: 'M',
    badgeType: 's02',
    category: '# MUSICAL',
    title: 'Musical Les Misérables : 뮤지컬 레미제라블',
    summary: '당신이 꿈꾸던 웨스트엔드의 감동! 그 전율의 순간을 스크린으로 경험하라!',
    sub1: '카메론 매킨토스 제작! 알피보 x 캐리 호프 플레처 X 맷 루카스',
    sub2: '5월 13일 대개봉!',
  },
];

function Icecon() {
  // 처음 큰 포스터로 보여줄 데이터 (원하시면 iceconItems[0] 또는 다른 항목으로 설정)
  const [mainItem, setMainItem] = useState(iceconItems[0]);

  // 아래 작은 포스터 목록 (Icecon02 ~ Icecon05)
  const thumbItems = iceconItems.slice(1);

  const handleSelectPoster = (e, item) => {
    e.preventDefault(); // Link로 인한 페이지 이동 방지
    setMainItem(item);
  };

  return (
    <>
      <section className='M_MC_Icecon'>
        <div className='M_MC_Icecon_inner'>
          <div className='M_MC_IceconLeft'>
            <h2>ICE CON</h2>
            <figure>
              <Link to='/' onClick={(e) => e.preventDefault()}>
                <span
                  className={
                    mainItem.badge === 'C'
                      ? 'badge_c'
                      : mainItem.badge === 'M'
                      ? 'badge_m'
                      : 'badge_s'
                  }
                >
                  {mainItem.badge}
                </span>
                <img src={`${process.env.PUBLIC_URL}${mainItem.img}`} alt={mainItem.title} />
              </Link>
            </figure>
          </div>

          <div className='M_MC_IceconRight'>
            <p className='p01'>{mainItem.category}</p>
            <h3>{mainItem.title}</h3>
            <p className='p02'>
              {mainItem.summary.split('\n').map((line, idx) => (
                <React.Fragment key={idx}>
                  {line}
                  {idx === 0 && <br />}
                </React.Fragment>
              ))}
            </p>
            <br />
            <p className='p_hide'>{mainItem.sub1}</p>
            <br className='br_hide' />
            <p className='p_hide'>
              {mainItem.sub2.split('\n').map((line, idx) => (
                <React.Fragment key={idx}>
                  {line}
                  {idx === 0 && <br />}
                </React.Fragment>
              ))}
            </p>

            <ul>
              {thumbItems.map((item, index) => (
                <li
                  key={item.id}
                  className={index === 0 ? 'li01' : ''}
                >
                  <Link
                    to='/'
                    onClick={(e) => handleSelectPoster(e, item)}
                  >
                    <span className={item.badgeType}>{item.badge}</span>
                    <img src={`${process.env.PUBLIC_URL}${item.img}`} alt={item.title} />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}

export default Icecon;