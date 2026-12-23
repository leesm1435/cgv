
import React, { useEffect, useState } from 'react'
import { Link } from "react-router-dom";
import StoreItem from './StoreItem';
import '../style/Stores.css'
import axios from 'axios';

function Stores() {
  const [data, setData] = useState([]);

  const loadData = () => {
    axios
      .get('http://localhost:9070/store')
      .then((res) => {
        setData(res.data)
      })
      .catch(err => console.log(err));
  }
  
  useEffect(() => {
    loadData();
  },[]);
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
              data.map((item) => (
                <StoreItem key={item.store_no} item={item} />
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
