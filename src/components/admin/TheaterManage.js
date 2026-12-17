import React, { useEffect, useState } from 'react'
// import dummy from '../../data/theater.json'
import '../../style/admin/AdminTheaters.css'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'

function TheaterManage() {
  // const [theater, setTheater] = useState(dummy)
  const navigate = useNavigate()
  const [tData, setTData] = useState([])

  const loadData=()=>{
    axios
    .get('http://localhost:1234/theater')
    
    .then(res=>{setTData(res.data)})
    .catch(err=>console.log(err))
  }
  useEffect(()=>{
    loadData()
  },[])


  const delData=(id)=>{
    if(window.confirm('정말로 삭제하시겠습니까?')){
      axios.delete(`http://localhost:1234/theater/${id}`)
      .then(()=>{
        alert('삭제가 성공적으로 되었습니다.')
        loadData()
      })
      .catch((err)=>{console.log(err)})
    }

  }
  return (
    <main>
      <section className='AdminTheaters'>
        <h1>극장 관리 페이지</h1>
        <div className='table_top'>
          <input type='search' placeholder='검색어를 입력하세요. (극장명, 지역)'/>
          <Link to='/admin/theaterinput' className='newTheater'>신규 극장 등록</Link>
        </div>

        <table>
          <caption>극장 테이블</caption>
          <thead>
            <tr>
              <th>No</th>
              <th>지역</th>
              <th>극장명</th>
              <th>주소</th>
              <th>시/도</th>
              <th>번호</th>
              <th>관</th>
              <th>관리</th>
            </tr>
          </thead>
          <tbody>
            {tData.slice(0,100).map((item)=>(
              <tr key={item.THEATER_ID}>
                <td>{item.theater_no}</td>
                <td>{item.region_no}</td>
                <td>{item.theater_name}</td>
                <td>{item.theater_address}</td>
                <td>{item.THEATER_ID}</td>
                <td>{item.theater_tel}</td>
                <td>{item.TOTAL_HALLS}</td>
                <td>
                  <button className='btn theater_update_btn' onClick={()=>{navigate(`/admin/TheaterUpdate/${item.theater_no}`)}}>수정</button>
                  &nbsp;
                  <button className='btn theater_delete_btn' onClick={()=>delData(item.THEATER_ID)}>삭제</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </main>
  )
}

export default TheaterManage