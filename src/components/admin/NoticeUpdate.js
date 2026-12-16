import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router';
function NoticeUpdate() {
  const { n_no } = useParams();
  const [form, setForm] = useState({
    n_title:'',
    n_content:''
  });
  
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get(`http://localhost:9070/notice/${n_no}`)
      .then((res) => {
        console.log('서버 응답 값 : ', res.data);

        if(Array.isArray(res.data)) {
          setForm(res.data[0]);
        } else {
          setForm(res.data);
        }
      })
      .catch(err => console.log('조회오류 : ', err));
  },[n_no]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    axios
      .put(`http://localhost:9070/notice/${n_no}`, {
        n_title:form.n_title,
        n_content:form.n_content
      })
      .then(() => {
        alert('공지사항 수정 완료');
        navigate('/admin/noticeManage');
      })
      .catch(err => console.log('수정 실패', err));
    
  }
  return (
<main>
      <section className='notice_input_wrap'>
        <h1>공지사항 수정 페이지</h1>
        <form onSubmit={handleSubmit}>
            <label htmlFor='n_title'>제목</label>
            <input 
              type='text' 
              name='n_title' 
              id='n_title'
              value={form.n_title}
              onChange={handleChange}
              placeholder='공지사항 제목을 입력하세요'
              required
            />

            <label htmlFor='n_content'>내용</label>
            <textarea  
              name='n_content' 
              id='n_content'
              value={form.n_content}
              onChange={handleChange}
              placeholder='내용을 입력하세요'
              required
            />
          <button type='submit'>수정하기</button>
        </form>
      </section>
    </main>
  )
}

export default NoticeUpdate