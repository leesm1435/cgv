import React from 'react'
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faTicket,
  faClapperboard,
  faCalendarDays,
  faCouch,
  faTv,
  faUser,
  faChair,
  faCircleCheck,
  faChevronLeft
} from '@fortawesome/free-solid-svg-icons';
import '../style/TicketInfo.css';

function TicketInfo() {
  return (
    <>
      <section className='ticketinfo'>
        <div className='ticketinfo_inner'>
          <Link to="/"><p className='back'><FontAwesomeIcon icon={faChevronLeft} />메인으로</p></Link>
          <img src={`${process.env.PUBLIC_URL}/images/Logo.png`} alt='' />
          <div className='box'>
            <img src={`${process.env.PUBLIC_URL}/images/TicketInfo.png`} alt='' />
            <div>
              <h2>예매정보 확인<FontAwesomeIcon icon={faCircleCheck} /></h2>
              <p>
                <span className='icon'><FontAwesomeIcon icon={faTicket} /> 티켓번호 : </span>
                <span>0000 0001  0010 0011</span>
              </p>
              <p>
                <span className='icon'><FontAwesomeIcon icon={faClapperboard} /> 영화 : </span>
                <span>오디세이</span>
              </p>
              <p>
                <span className='icon'><FontAwesomeIcon icon={faCalendarDays} /> 날짜 및 상영시간 : </span>
                <span>2026.11.12 15:00</span>
              </p>
              <p>
                <span className='icon'><FontAwesomeIcon icon={faCouch} /> 극장 : </span>
                <span>강남CGV</span>
              </p>
              <p>
                <span className='icon'><FontAwesomeIcon icon={faTv} />상영관 : </span>
                <span>7층 IMAX관</span>
              </p>
              <p>
                <span className='icon'><FontAwesomeIcon icon={faUser} /> 인원 : </span>
                <span>성인 2명</span>
              </p>
              <p>
                <span className='icon'><FontAwesomeIcon icon={faChair} /> 좌석번호 : </span>
                <span>G05 G06</span>
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default TicketInfo