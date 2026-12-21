import axios from 'axios';
import React, { useState } from 'react'
import { useNavigate } from 'react-router';

import '../../style/admin/AdminRequest.css'

function AdminRequest() {
  const [form, setForm] = useState({
    name: '',
    id: '',
    password:''
  }); 

  const [error, setError] = useState('');  
  const navigate = useNavigate();

  const handleChange = (e) => {
    const {name, value} = e.target;
    setForm((prev) => ({
      ...prev,
      [name]:value
    }))
    setError('');
  }

  const handleSubmit = async e => {
    e.preventDefault();
    if (!form.name.trim()) {
      setError('사원명을 입력하세요.');
      return;
    }

    if(!form.id.trim()) {
      setError('사원번호를 입력하세요.');
      return;
    }

    if(!form.password) {
      setError('비밀번호를 입력하세요.');
      return;
    }
    setError('');

    try {
      await axios.post('http://localhost:9070/adminrequest', {
        name:form.name,
        id:form.id,
        password:form.password
      });

      alert('관리자 권한 요청이 완료되었습니다.');

      setForm({
        name:'',
        id:'',
        password:''
      })
      navigate('/admin');
    }
    

    catch(error){
      setError(error.response?.data?.error || '요청 실패');
    }
  }



  return (
    <>
      <main>
        <section className='adminRequestPage'>
          <h1>관리자 권한요청</h1>
          <form onSubmit={handleSubmit}>
            <div className='AR_name'>
              <label htmlFor='AR_nameBox'>사원명</label>
              <input 
                type='text' 
                id='AR_nameBox' 
                placeholder='이름을 입력해주세요.' 
                value={form.name}
                name='name'
                onChange={handleChange}
              />
            </div>

            <div className='AR_eNum'>
              <label htmlFor='AR_eNumBox'>사원번호</label>
              <input type='text' id='AR_eNumBox' placeholder='사원번호를 입력하세요' name='id' value={form.id} onChange={handleChange} />
            </div>

            <div className='AR_pw'>
              <label htmlFor='AR_pwBox'>비밀번호</label>
              <input type='password' id='AR_pwBox' placeholder='사용할 비밀번호를 입력하세요' name='password' value={form.password} onChange={handleChange} />
            </div>
            {error && (
              <p style={{ color: '#f00', margin: '10px 0' }}>
                {error}
              </p>
            )}

            <button type='submit'>요청하기</button>
          </form>
        </section>
      </main>
    </>
  )
}

export default AdminRequest