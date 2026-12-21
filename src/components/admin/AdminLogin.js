
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'

import '../../style/admin/AdminLogin.css'

function AdminLogin() {
  const [form, setForm] = useState({
    id:'',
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
  }

  const handleSubmit = async e => {
  e.preventDefault();
  setError('');
  try{
    const res = await axios.post('http://localhost:9070/adminlogin', form);

    localStorage.setItem('token', res.data.token);
    localStorage.setItem('name', res.data.name);

    window.dispatchEvent(new Event('adminLogin'));

    alert('인증 성공');
    navigate('/admin/moviemanage');
  }

  catch(error){
    setError('인증 실패, 다시 시도하세요.');
  }
}

  return (
    <>
      <main>
        <section className='adminLoginPage'>
          <h1>관리자 로그인</h1>

          <form onSubmit={handleSubmit}>
            <div className='adminNum'>
              <label htmlFor='id'>사원번호</label>
              <input
                type='text'
                id='id'
                name='id'
                value={form.id}
                onChange={handleChange}
                placeholder='사원번호를 입력하세요'
                required
              />
            </div>

            <div className='adminPassword'>
              <label htmlFor='password'>비밀번호</label>
              <input
                type='password'
                id='password'
                name='password'
                value={form.password}
                onChange={handleChange}
                placeholder='비밀번호를 입력하세요'
                required
              />
            </div>
            {error && <p style={{color:"#f00", margin:'10px 0px'}}>{error}</p>}

            <div className='adminENumSave'>
              <input type='checkbox' id='eNumSave' />
              <label htmlFor='eNumSave'>사원번호 저장</label>
            </div>

            <button type='submit'>인증하기</button>

            <Link to='/admin/request'>관리자 권한요청</Link>
          </form>
        </section>
      </main>
    </>
  )
}

export default AdminLogin
