import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router'
// css
import '../style/NoticeDetail.css'

function NoticeDetail() {
  const {n_no} = useParams();
  const navigate = useNavigate();

  const [data, setData] = useState('');

  const loadData = () => {
    axios
      .get(`http://localhost:9070/notice/${n_no}`)
      .then((res) => {
        setData(res.data);
      })
      .catch(err => console.log(err));
  }

  useEffect(() => {
    loadData();
  },[n_no]);

  if(!data) {
    return <div>
      공지사항을 불러오는 중입니다.
    </div>
  }

  return (
    <main>
      <section className='NoticeDetail_wrap'>
        <h1>공지사항</h1>
        <div className='NoticeDetail_top'>
        <h2>{data.n_title}</h2>
          <div className='ND_top_inner'>
            <span>번호 : {data.n_no}</span>
            <span>등록일 : {data.n_date?.substring(0, 10)}</span>
            <span>조회수 : {data.n_hit}</span>
          </div>
        </div>

        <div className='ND_content'>
          {data.n_content}
        </div>

        <button onClick={() => navigate('/notice')}>목록으로</button>
      </section>
    </main>
  )
}

export default NoticeDetail