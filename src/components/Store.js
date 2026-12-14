
import React from 'react'
import { Link, useNavigate } from "react-router-dom";
import '../style/Store.css'

function Store() {
  const navigate = useNavigate();

  // 상품 데이터
  const stores = [
    {
      id: 1,
      img: 'Store01.png',
      name: '스몰세트',
      info: '팝콘M1 + 음료M1',
      price: '9,000원',
      best: true
    },
    {
      id: 2,
      img: 'Store02.png',
      name: 'CGV콤보',
      info: '팝콘L1 + 음료M2',
      price: '10,500원',
      best: true
    },
    {
      id: 3,
      img: 'Store03.png',
      name: '더블콤보',
      info: '팝콘M2 + 음료M2',
      price: '13,000원',
      best: false
    },
    {
      id: 4,
      img: 'Store04.png',
      name: '라지세트',
      info: '팝콘L2 + 음료L2',
      price: '15,000원',
      best: false
    },
    {
      id: 5,
      img: 'Store05.png',
      name: '시그니처 팝콘콤보',
      info: '시그니처팝콘M2 + 음료M2',
      price: '16,000원',
      best: false
    }
  ];

  
  // 상품 목록 출력 함수
  const renderStores = (isDuplicate = false) => (
    stores.map((item) => (
      <li
        key={`${isDuplicate ? 'duplicate-' : ''}${item.id}`}
        className={item.id > 3 ? 'li_none' : ''}
      >
        <Link to='/' tabIndex={isDuplicate ? -1 : 0}>
          <img
            src={`${process.env.PUBLIC_URL}/images/${item.img}`}
            alt={item.name}
          />
          {item.best && <span>BEST</span>}
        </Link>

        <p>{item.name}</p>
        <p>{item.info}</p>
        <p>{item.price}</p>
      </li>
    ))
  );

  return (
    <>
      <section className='M_MC_Store'>
        <div className='M_MC_Store_inner'>

          <h2>STORE</h2>

          {/* 상품 마퀴 영역 */}
          <div className='Store_marquee'>
            <div className='Store_track'>

              {/* 원본 상품 */}
              <ul className='Store_group'>
                {renderStores()}
              </ul>

              {/* 반복 상품 */}
              <ul className='Store_group' aria-hidden='true'>
                {renderStores(true)}
              </ul>

            </div>
          </div>

          <button
            type='button'
            onClick={() => navigate('/store')}
          >
            더보기
          </button>

          <Link to='/' className='Store_banner'>
            <img
              src={`${process.env.PUBLIC_URL}/images/StoreBanner.png`}
              alt='CGV 스토어 배너'
            />
          </Link>

        </div>
      </section>
    </>
  )
}

export default Store
