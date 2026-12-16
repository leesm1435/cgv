import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router'
// css
import '../../style/admin/NoticeDesign.css' 

function NoticeCreate() {
  const [notice, setNotice] = useState({
    n_title:'',
    n_content:''
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setNotice({
      ...notice,
      [e.target.name]:e.target.value
    });
  }

  const handleSubmit = (e) => {
    e.preventDefault();

    axios
    .post(`http://localhost:9070/notice`, notice)
    .then (() => {
      alert('공지사항 등록 성공');
      navigate('/admin/noticeManage');
    })
    .catch(err => console.log(err));
  }


  return (
    <main>
      <section className='notice_input_wrap'>
        <h1>공지사항 등록 페이지</h1>
        <form onSubmit={handleSubmit}>
            <label htmlFor='n_title'>제목</label>
            <input 
              type='text' 
              name='n_title' 
              id='n_title'
              value={notice.n_title}
              onChange={handleChange}
              placeholder='공지사항 제목을 입력하세요'
            />

            <label htmlFor='n_content'>내용</label>
            <textarea  
              name='n_content' 
              id='n_content'
              value={notice.n_content}
              onChange={handleChange}
              placeholder='내용을 입력하세요'
            />
          <button type='submit'>등록하기</button>
        </form>
      </section>
    </main>
  )
}

export default NoticeCreate