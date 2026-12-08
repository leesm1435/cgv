
import React from 'react'
import { Link } from "react-router-dom";
import StoreItem from './StoreItem';
import '../style/Stores.css'

function Stores() {

  // 상품 데이터
  const stores = [
    {
      id: 1,
      img: '/images/Store01.png',
      name: '스몰세트',
      info: '팝콘M1 + 콜라M1',
      price: '10,000원',
      best: true
    },
    {
      id: 2,
      img: '/images/Store02.png',
      name: 'CGV콤보',
      info: '팝콘L1 + 음료M2',
      price: '10,500원',
      best: true
    },
    {
      id: 3,
      img: '/images/Store03.png',
      name: '더블콤보',
      info: '팝콘M2 + 음료M2',
      price: '13,000원',
      best: false
    },
    {
      id: 4,
      img: '/images/Store04.png',
      name: '라지세트',
      info: '팝콘L2 + 음료L2',
      price: '15,000원',
      best: false
    },
    {
      id: 5,
      img: '/images/Store05.png',
      name: '시그니처 팝콘콤보',
      info: '시그니처팝콘M2 + 음료M2',
      price: '16,000원',
      best: false
    },
    {
      id: 6,
      img: '/images/Store05.png',
      name: '시그니처 팝콘콤보',
      info: '시그니처팝콘M2 + 음료M2',
      price: '16,000원',
      best: false
    },
    {
      id: 7,
      img: '/images/Store05.png',
      name: '시그니처 팝콘콤보',
      info: '시그니처팝콘M2 + 음료M2',
      price: '16,000원',
      best: false
    },
    {
      id: 8,
      img: '/images/Store05.png',
      name: '시그니처 팝콘콤보',
      info: '시그니처팝콘M2 + 음료M2',
      price: '16,000원',
      best: false
    }
  ]

  return (
    <>
      <section className='stores_page'>
        <h1>스토어페이지</h1>

        <div className='storesPage_wrap'>

          <div className='storesPage_top'>

            <ul>
              <li><Link to='/stores'>매점</Link></li>
              <li><Link to='/goods'>굿즈</Link></li>
              <li><Link to='/giftcard'>영화관람권</Link></li>
            </ul>

            {/* PC 및 태블릿 배너 */}
            <Link to='/' className='storesPage_banner'>
              <img
                src={`${process.env.PUBLIC_URL}/images/StoreBanner.png`}
                alt='스토어 배너'
              />
            </Link>

            {/* 모바일 전용 배너 */}
            <Link to='/' className='storesPage_mbanner'>
              <img
                src={`${process.env.PUBLIC_URL}/images/mbanner.png`}
                alt='모바일 스토어 배너'
              />
            </Link>

          </div> {/* .storesPage_top */}

          <ul className='storesPage_list'>
            {
              stores.map((item) => (
                <StoreItem key={item.id} item={item} />
              ))
            }
          </ul>

          <button type='button'>더보기</button>

        </div> {/* .storesPage_wrap */}
      </section>
    </>
  )
}

export default Stores
