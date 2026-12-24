
import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import '../style/NotFound.css';

function NotFound() {
  // 룬 문자 목록
  const runeSymbols = [
    'ᚠ', 'ᚢ', 'ᚦ', 'ᚨ', 'ᚱ', 'ᚲ',
    'ᚷ', 'ᚹ', 'ᚺ', 'ᚾ', 'ᛁ', 'ᛃ',
    'ᛇ', 'ᛈ', 'ᛉ', 'ᛊ', 'ᛏ', 'ᛒ',
    'ᛖ', 'ᛗ', 'ᛚ', 'ᛜ', 'ᛞ', 'ᛟ'
  ];

  // 랜덤 마법 효과 생성
  const magicEffects = useMemo(() => {
    // 흩어진 룬 문자 45개
    const runes = Array.from({ length: 45 }, (_, index) => ({
      id: index,
      symbol: runeSymbols[Math.floor(Math.random() * runeSymbols.length)],
      left: Math.random() * 100,
      top: Math.random() * 100,
      size: Math.random() * 22 + 12,
      rotate: Math.random() * 360,
      duration: Math.random() * 5 + 3,
      delay: Math.random() * 5,
      opacity: Math.random() * 0.5 + 0.2
    }));

    // 마력 입자 65개
    const particles = Array.from({ length: 65 }, (_, index) => ({
      id: index,
      left: Math.random() * 100,
      top: Math.random() * 100,
      size: Math.random() * 5 + 2,
      duration: Math.random() * 5 + 3,
      delay: Math.random() * 5
    }));

    // 원형 마법진 8개
    const circles = Array.from({ length: 8 }, (_, index) => ({
      id: index,
      left: Math.random() * 100,
      top: Math.random() * 100,
      size: Math.random() * 130 + 90,
      duration: Math.random() * 35 + 25,
      delay: Math.random() * 5,
      reverse: Math.random() > 0.5
    }));

    return { runes, particles, circles };
  }, []);

  // 원형 룬 마법진 6개
  const runeOrbits = useMemo(() => {
    return Array.from({ length: 6 }, (_, index) => ({
      id: index,
      size: 220 + index * 120,
      duration: 15 + index * 7,
      reverse: index % 2 !== 0,
      runes: Array.from({ length: 12 }, (_, runeIndex) => ({
        id: runeIndex,
        symbol: runeSymbols[
          (index * 5 + runeIndex) % runeSymbols.length
        ],
        angle: runeIndex * 30
      }))
    }));
  }, []);

  return (
    <div className="NotFound">

      {/* 배경 마법 효과 */}
      <div className="space_bg">

        <div className="stars"></div>

        <div className="red_light"></div>
        <div className="blue_light"></div>

        <div className="energy_circle"></div>

        {/* 랜덤 룬 문자 */}
        <div className="magic_runes">
          {magicEffects.runes.map((rune) => (
            <span
              className="magic_rune"
              key={rune.id}
              style={{
                left: `${rune.left}%`,
                top: `${rune.top}%`,
                fontSize: `${rune.size}px`,
                transform: `rotate(${rune.rotate}deg)`,
                animationDuration: `${rune.duration}s`,
                animationDelay: `${rune.delay}s`,
                '--rune-opacity': rune.opacity
              }}
            >
              {rune.symbol}
            </span>
          ))}
        </div>

        {/* 원형 룬 문자 마법진 */}
        <div className="magic_rune_orbits">
          {runeOrbits.map((orbit) => (
            <div
              className={`rune_orbit rune_orbit_${orbit.id + 1}`}
              key={orbit.id}
              style={{
                width: `${orbit.size}px`,
                height: `${orbit.size}px`,
                animationDuration: `${orbit.duration}s`,
                animationDirection: orbit.reverse ? 'reverse' : 'normal'
              }}
            >
              {orbit.runes.map((rune) => (
                <span
                  className="orbit_rune"
                  key={rune.id}
                  style={{
                    transform: `rotate(${rune.angle}deg) translateY(-${orbit.size / 2}px)`
                  }}
                >
                  {rune.symbol}
                </span>
              ))}
            </div>
          ))}
        </div>

        {/* 랜덤 원형 마법진 */}
        <div className="magic_circles">
          {magicEffects.circles.map((circle) => (
            <div
              className={`magic_circle ${circle.reverse ? 'reverse' : ''}`}
              key={circle.id}
              style={{
                left: `${circle.left}%`,
                top: `${circle.top}%`,
                width: `${circle.size}px`,
                height: `${circle.size}px`,
                animationDuration: `${circle.duration}s`,
                animationDelay: `${circle.delay}s`
              }}
            >
              <div className="circle_inner">
                <div className="circle_symbol"></div>
                <div className="circle_diamond"></div>
                <div className="circle_core"></div>
              </div>

              <span className="circle_runes">
                ᚠ ᚱ ᚷ ᛟ ᚨ ᛉ ᛞ ᚺ
              </span>
            </div>
          ))}
        </div>

        {/* 마력 입자 */}
        <div className="magic_particles">
          {magicEffects.particles.map((particle) => (
            <span
              className="magic_particle"
              key={particle.id}
              style={{
                left: `${particle.left}%`,
                top: `${particle.top}%`,
                width: `${particle.size}px`,
                height: `${particle.size}px`,
                animationDuration: `${particle.duration}s`,
                animationDelay: `${particle.delay}s`
              }}
            ></span>
          ))}
        </div>

        {/* 화면 가장자리 마력 */}
        <div className="magic_edge magic_edge_top"></div>
        <div className="magic_edge magic_edge_bottom"></div>
        <div className="magic_edge magic_edge_left"></div>
        <div className="magic_edge magic_edge_right"></div>

      </div>

      {/* 404 콘텐츠 */}
      <div className="error_content">

        <p className="error_subtitle">
          MARVEL CINEMATIC EXPERIENCE
        </p>

        <h1 className="error_number">
          404
        </h1>

        <div className="error_line"></div>

        <h2>
          THE PAGE HAS COLLECTED BY DOCTOR. DOOM
        </h2>

        <p className="error_desc">
          찾으시는 페이지가 닥터 둠에게 수집되었습니다.
          <br />
          당신도 그의 컬렉션이 되기 전에 메인페이지로 돌아가세요.
        </p>

        <div className="error_buttons">
          <Link to="/" className="home_btn">
            <span>홈으로 돌아가기</span>
            <span className="arrow">→</span>
          </Link>
        </div>

        <p className="error_bottom">
          CGV CINEMA · THE SHOW MUST GO ON
        </p>

      </div>

    </div>
  );
}

export default NotFound;
