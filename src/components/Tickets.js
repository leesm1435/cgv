import React from 'react'
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faChevronLeft, faChevronRight } from "@fortawesome/free-solid-svg-icons";
import { faPlus, faMinus } from "@fortawesome/free-solid-svg-icons";
import '../style/Tickets.css'



function Tickets() {
  return (
    <>
      <section className='Tickets'>
        <div className='Tickets_inner'> 
          <div className='Tickets_left'>
            <div className='Tickets_movie'>
              <h2>영화</h2>
              <ul>
                <button type='button'aria-label="이전"><FontAwesomeIcon icon={faChevronLeft} /></button>
                <li><Link to="/"><img src={`/images/Movies01.png`} /></Link></li>
                <li><Link to="/"><img src={`/images/Movies02.png`} /></Link></li>
                <li><Link to="/"><img src={`/images/Movies03.png`} /></Link></li>
                <li><Link to="/"><img src={`/images/Movies04.png`} /></Link></li>
                <li><Link to="/"><img src={`/images/Movies05.png`} /></Link></li>
                <button type='button'aria-label="다음"><FontAwesomeIcon icon={faChevronRight} /></button>
              </ul>
            </div>{/*-------------영화------------*/}

            <div className='Tickets_region'>
              <h2>지역</h2>
              <ul>
                <li>서울</li>
                <li>경기</li>
                <li>강원</li>
                <li>대전/충청</li>
                <li>대구</li>
                <li>부산/울산</li>
                <li>경상</li>
                <li>광주/전라/제주</li>
              </ul>
            </div>{/*-------------지역------------*/}

            <div className='Tickets_theater'>
              <h2>극장</h2>
              <ul>
                <button type='button'aria-label="이전"><FontAwesomeIcon icon={faChevronLeft} /></button>
                <li>강남</li>
                <li>강변</li>
                <li>고덕강일</li>
                <li>구로</li>
                <li>대학로</li>
                <li>동대문</li>
                <li>등촌</li>
                <li>명동</li>
                <button type='button'aria-label="다음"><FontAwesomeIcon icon={faChevronRight} /></button>
                {/* <li>미아</li>
                <li>방학</li>
                <li>불광</li>
                <li>상봉</li>
                <li>성신여대입구</li>
                <li>수유</li>
                <li>신촌아트레온</li>
                <li>씨네드쉐프 압구정</li>
                <li>씨네드쉐프 용산</li>
                <li>압구정</li>
                <li>여의도</li>
                <li>연남</li>
                <li>영등포타임스퀘어</li>
                <li>왕십리</li>
                <li>용산아이파크몰</li>
                <li>중계</li>
                <li>천호</li>
                <li>청담씨네시티</li>
                <li>피카디리1958</li>
                <li>홍대</li> */}
              </ul>
            </div>{/*-------------극장------------*/}

            <div className='Tickets_date'>
              <h2>날짜</h2>
              <ul>
                <button type='button'aria-label="이전"><FontAwesomeIcon icon={faChevronLeft} /></button>
                <li>11.02(월)</li>
                <li>11.03(화)</li>
                <li>11.04(수)</li>
                <li>11.05(목)</li>
                <li>11.06(금)</li>
                <li>11.07(토)</li>
                <li>11.08(일)</li>
                <li>11.09(월)</li>
                <button type='button'aria-label="다음"><FontAwesomeIcon icon={faChevronRight} /></button>
              </ul>
            </div>{/*-------------날짜------------*/}

            <div className='Tickets_screen'> 
              <h2>상영관</h2>
              <ul>
                <li><img src="/images/screen01.png" alt="" /></li>
                <li><img src="/images/screen02.png" alt="" /></li>
                <li><img src="/images/screen03.png" alt="" /></li>
                <li><img src="/images/screen04.png" alt="" /></li>
                <li><img src="/images/screen05.png" alt="" /></li>
                <li><img src="/images/screen06.png" alt="" /></li>
                <li><img src="/images/screen07.png" alt="" /></li>
              </ul>
            </div>{/*-------------상영관------------*/}

            <div className='Tickets_time'>
              <h2>시간</h2>
              <ul>
                <li>14:20-16:20</li>
                <li>15:20-17:20</li>
                <li>18:20-20:20</li>
                <li>21:20-23:20</li>
              </ul>
            </div>{/*-------------시간------------*/}

            <div className='Tickets_people'>
              <ul>
                <li>
                  <p>성인</p>
                  <div>
                    <FontAwesomeIcon icon={faMinus} />
                    <span>1</span>
                    <FontAwesomeIcon icon={faPlus} />
                  </div>
                </li>
                <li>
                  <p>청소년</p>
                  <div>
                    <FontAwesomeIcon icon={faMinus} />
                    <span>0</span>
                    <FontAwesomeIcon icon={faPlus} />
                  </div>
                </li>
                <li>
                  <p>우대</p>
                  <div>
                    <FontAwesomeIcon icon={faMinus} />
                    <span>0</span>
                    <FontAwesomeIcon icon={faPlus} />
                  </div>
                </li>
                <li>
                  <p>경로</p>
                  <div>
                    <FontAwesomeIcon icon={faMinus} />
                    <span>0</span>
                    <FontAwesomeIcon icon={faPlus} />
                  </div>
                </li>
              </ul>
            </div>{/*-------------인원------------*/}
          </div>{/*왼쪽박스*/}



          <div className='Tickets_right'>
            <figure>
              <img src={`/images/Movies04.png`} />
              <div>
                <p>영화&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;듄:파트3</p>
                <p>지역&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;서울</p>
                <p>극장&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;CGV강남</p>
                <p>날짜&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;11.02(일)</p>
                <p>상영관&nbsp;&nbsp;&nbsp;Dollby Atomos</p>
                <p>시간&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;14:20 ~ 16:20</p>
                <p>인원&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;성인 1명</p>
              </div>
              <button type='button'>자리선택</button>
              <button type='button'>예매하기</button>
            </figure>
          </div>{/*오른쪽박스*/}
        </div>{/*이너박스*/}
      </section>
    </>
  )
}

export default Tickets