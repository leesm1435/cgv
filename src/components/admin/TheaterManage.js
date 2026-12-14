import React, { useEffect, useState } from 'react'
// import dummy from '../../data/theater.json'
import '../../style/admin/AdminTheaters.css'
import { Link } from 'react-router-dom'
import axios from 'axios'

function TheaterManage() {
  // const [theater, setTheater] = useState(dummy)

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
    <div className='AdminTheaters'>
      <div className="wrap">
        <div className="search">
          <input type="search" />
        </div>
        <Link to='/admin/theaterinput' className="newTheater">
          신규 극장 추가하기
        
        </Link>
      </div>
      
      <table>
        <thead>
          <tr>
            <th>No</th>
            <th>지역</th>
            <th>극장명</th>
            <th>주소</th>
            <th>시/도</th>
            <th>번호</th>
            <th>관</th>
            <th>수정,삭제</th> {/* 8컬럼 */}
          </tr>
        </thead>
        <tbody>
          {tData.slice(0,100).map((item)=>(
            <tr key={item.THEATER_ID}>
              <th>{item.THEATER_NO}</th>
              <th>{item.region}</th>
              <th>{item.NAME}</th>
              <th>{item.LOCATION}</th>
              <th>{item.CONTACT_NUMBER}</th>
              <th>{item.THEATER_ID}</th>
              <th>{item.TOTAL_HALLS}</th>
              <th className='ATbuttons'>
                <button>수정</button>
                <button onClick={()=>delData(item.THEATER_ID)}>삭제</button>
              </th>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  )
}

export default TheaterManage