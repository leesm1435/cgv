import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import '../../style/admin/AdminNotice.css';

function NoticeManage() {
  const [data, setData] = useState([]);
  const navigate = useNavigate();

  const loadData = () => {
    axios
    .get('http://localhost:9070/notice')
    .then((res) => {
      setData(res.data);
    })
    .catch((err) => console.log(err));
  }

  useEffect(() => {
    loadData();
  }, []);

  const deleteData = (n_no) => {
    if(window.confirm('정말로 삭제하시겠습니까?')) {
      axios
      .delete(`http://localhost:9070/notice/${n_no}`)
      .then(() => {
        alert('공지사항이 삭제되었습니다.');
        loadData();
      })
      .catch(err => console.log(err));
    };
  }

  return (
    <main>
      <section className='Admin_NoticePage_Wrap'>
        <h1>공지사항 관리 페이지</h1>
        <div className='table_top'>
          <input type='search' placeholder='검색어를 입력하세요. (번호, 내용)'/>
          <button onClick={() => navigate('/admin/noticeManage/createnotice')}>신규 공지 등록</button>
        </div>
        
        <table>
          <caption>공지사항 테이블</caption>
          <thead>
            <tr>
              <th>번호</th>
              <th>제목</th>
              <th>등록일</th>
              <th>관리</th>
            </tr>
          </thead>

          <tbody>
            {
              data.map((notice) => (
                <tr key={notice.n_no}>
                  <td>{notice.n_no}</td>
                  <td>{notice.n_title}</td>
                  <td>{notice.n_date.substring(0, 10)}</td>
                  <td>
                    <button className='btn notice_update_btn' onClick={() => navigate(`/admin/noticeManage/${notice.n_no}`)}>수정</button>
                    &nbsp;
                    <button className='btn notice_delete_btn' onClick={() => deleteData(notice.n_no)}>삭제</button>
                  </td>

                </tr>
              ))
            }
          </tbody>
        </table>
      </section>
    </main>
  )
}

export default NoticeManage