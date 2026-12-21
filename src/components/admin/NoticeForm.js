
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';

// css
import '../../style/admin/NoticeDesign.css';

function NoticeForm() {
  const { n_no } = useParams();

  const navigate = useNavigate();

  // 등록 및 수정 구분
  const isUpdate = Boolean(n_no);

  const [notice, setNotice] = useState({
    n_title: '',
    n_content: ''
  });

  // 수정 모드일 때 기존 공지사항 조회
  useEffect(() => {
    if (isUpdate) {
      axios
        .get(`http://localhost:9070/notice/${n_no}`)
        .then((res) => {
          console.log('서버 응답 값 : ', res.data);

          if (Array.isArray(res.data)) {
            setNotice(res.data[0]);
          } else {
            setNotice(res.data);
          }
        })
        .catch((err) => console.log('조회 오류 : ', err));
    }
  }, [n_no, isUpdate]);

  // 입력값 변경
  const handleChange = (e) => {
    const { name, value } = e.target;

    setNotice((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  // 등록 및 수정
  const handleSubmit = (e) => {
    e.preventDefault();

    if (isUpdate) {
      // 공지사항 수정
      axios
        .put(`http://localhost:9070/notice/${n_no}`, {
          n_title: notice.n_title,
          n_content: notice.n_content
        })
        .then(() => {
          alert('공지사항 수정 완료');
          navigate('/admin/noticeManage');
        })
        .catch((err) => console.log('수정 실패 : ', err));
        return;
    }  
    // 공지사항 등록
      axios
        .post('http://localhost:9070/notice', notice)
        .then(() => {
          alert('공지사항 등록 성공');
          navigate('/admin/noticeManage');
        })
        .catch((err) => console.log('등록 실패 : ', err));
  };

  return (
    <main>
      <section className='notice_input_wrap'>
        <h1>
          {isUpdate ? '공지사항 수정 페이지' : '공지사항 등록 페이지'}
        </h1>

        <form onSubmit={handleSubmit}>
          <label htmlFor='n_title'>제목</label>

          <input
            type='text'
            name='n_title'
            id='n_title'
            value={notice.n_title || ''}
            onChange={handleChange}
            placeholder='공지사항 제목을 입력하세요'
            required
          />

          <label htmlFor='n_content'>내용</label>

          <textarea
            name='n_content'
            id='n_content'
            value={notice.n_content || ''}
            onChange={handleChange}
            placeholder='내용을 입력하세요'
            required
          />

          <button type='submit'>
            {isUpdate ? '수정하기' : '등록하기'}
          </button>
        </form>
      </section>
    </main>
  );
}

export default NoticeForm;
