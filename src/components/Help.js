import React from 'react'

function Help() {
  return (
    <div className='helpWrap'>
      <div className="helpInner">
        <ul>
          <li><img src={`${process.env.PUBLIC_URL}/images/01-customer-center.svg`} alt="" /><p>고객센터</p></li>
          <li><img src={`${process.env.PUBLIC_URL}/images/02-faq.svg`} alt="" /><p>자주 묻는 질문</p></li>
          <li><img src={`${process.env.PUBLIC_URL}/images/03-one-on-one-inquiry.svg`} alt="" /><p>1:1 문의</p></li>
          <li><img src={`${process.env.PUBLIC_URL}/images/04-group-rental-inquiry.svg`} alt="" /><p>단체/대관 문의</p></li>
          <li><img src={`${process.env.PUBLIC_URL}/images/05-lost-and-found.svg`} alt="" /><p>분실물 문의/접수</p></li>
          <li><img src={`${process.env.PUBLIC_URL}/images/06-premium-theater-booking.svg`} alt="" /><p>프리미엄관 대관예매</p></li>
        </ul>
      </div>
    </div>
  )
}

export default Help