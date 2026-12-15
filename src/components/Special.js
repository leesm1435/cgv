import React from 'react'
import '../style/Main.css'
import { Link } from 'react-router-dom'
function Special() {

  // const [bigPic, setBigPic] = useState

  
  return (
    <div>
      <section className='specialWrap'>
        <h2>PREMIUM THEATER</h2>
        <ul className='movieWrap'>
          <li>
            <img src={`${process.env.PUBLIC_URL}/images/PremiumTheaters/Special_dolby.png`} alt="" />
            <Link to="/">
              <div className="textWrap">
              <img src={`${process.env.PUBLIC_URL}/images/PremiumTheaters/Pmain_dolbyatmos.jpg`} alt="" />

              <span className='sSmallTitle'>
                위에 소제목제목
                <span className='sBigTitle'>
                  아래 큰제목
                </span>
              </span>
              <p>설명설명설명설명설명설명설명설명설명설명설명설명설명설명설명설명설명설명설명설명설명설명설명설명설명설명</p>
              </div>
            </Link>
          </li>
          <li>
            <img src={`${process.env.PUBLIC_URL}/images/PremiumTheaters/Special_imax.png`} alt="" />
            <Link to="/">
              <div className="textWrap">
                <img src={`${process.env.PUBLIC_URL}/images/PremiumTheaters/Pmain_imax.jpg`} alt="" />
                <span className='sSmallTitle'>
                  위에 소제목제목
                  <span className='sBigTitle'>
                    아래 큰제목
                  </span>
                </span>
                <p>설명설명설명설명설명설명설명설명설명설명설명설명설명설명설명설명설명설명설명설명설명설명설명설명설명설명</p>
              </div>
            </Link>
          </li>
          <li>
            <img src={`${process.env.PUBLIC_URL}/images/PremiumTheaters/Special_4dx.png`} alt="" />
            <Link to="/">
              <div className="textWrap">
                <img src={`${process.env.PUBLIC_URL}/images/PremiumTheaters/Pmain_4dx.jpg`} alt="" />
                <span className='sSmallTitle'>
                  위에 소제목제목
                  <span className='sBigTitle'>
                    아래 큰제목
                  </span>
                </span>
                <p>설명설명설명설명설명설명설명설명설명설명설명설명설명설명설명설명설명설명설명설명설명설명설명설명설명설명</p>
              </div>
            </Link>
          </li>
          <li>
            <img src={`${process.env.PUBLIC_URL}/images/PremiumTheaters/Special_screenx.png`} alt="" />
            <Link to="/">
              <div className="textWrap">
                <img src={`${process.env.PUBLIC_URL}/images/PremiumTheaters/Pmain_screenx.png`} alt="" />
                <span className='sSmallTitle'>
                  위에 소제목제목
                  <span className='sBigTitle'>
                    아래 큰제목
                  </span>
                </span>
                <p>설명설명설명설명설명설명설명설명설명설명설명설명설명설명설명설명설명설명설명설명설명설명설명설명설명설명</p>
              </div>
            </Link>
          </li>
          <li>
            <img src={`${process.env.PUBLIC_URL}/images/PremiumTheaters/Special_suite.png`} alt="" />
            <Link to="/">
              <div className="textWrap">
                <img src={`${process.env.PUBLIC_URL}/images/PremiumTheaters/Pmain_suitecinema.jpg`} alt="" />
                <span className='sSmallTitle'>
                  위에 소제목제목
                  <span className='sBigTitle'>
                    아래 큰제목
                  </span>
                </span>
                <p>설명설명설명설명설명설명설명설명설명설명설명설명설명설명설명설명설명설명설명설명설명설명설명설명설명설명</p>
              </div>
            </Link>
          </li>
          <li>
            <img src={`${process.env.PUBLIC_URL}/images/PremiumTheaters/Special_goldclass.png`} alt="" />
            <Link to="/">
              <div className="textWrap">
                <img src={`${process.env.PUBLIC_URL}/images/PremiumTheaters/Pmain_goldclass.jpg`} alt="" />
                <span className='sSmallTitle'>
                  위에 소제목제목
                  <span className='sBigTitle'>
                    아래 큰제목
                  </span>
                </span>
                <p>설명설명설명설명설명설명설명설명설명설명설명설명설명설명설명설명설명설명설명설명설명설명설명설명설명설명</p>
              </div>
            </Link>
          </li>
          <li>
            <img src={`${process.env.PUBLIC_URL}/images/PremiumTheaters/Special_premium.png`} alt="" />
            <Link to="/">
              <div className="textWrap">
                <img src={`${process.env.PUBLIC_URL}/images/PremiumTheaters/Pmain_premium.png`} alt="" />
                <span className='sSmallTitle'>
                  위에 소제목제목
                  <span className='sBigTitle'>
                    아래 큰제목
                  </span>
                </span>
                <p>설명설명설명설명설명설명설명설명설명설명설명설명설명설명설명설명설명설명설명설명설명설명설명설명설명설명</p>
              </div>
            </Link>
          </li>
        </ul>
      </section>
    </div>
  )
}

export default Special
