
import './App.css';
import './style/Reset.css';
import './style/common.css';

import { BrowserRouter, Routes, Route, Outlet } from 'react-router-dom';

// 사용자 레이아웃
import Header from './layout/Header';
import Footer from './layout/Footer';

// 관리자 레이아웃
import AdminHeader from './layout/admin/AdminHeader';
import AdminFooter from './layout/admin/AdminFooter';

// 사용자 페이지
import Main from './layout/Main';
import Login from './components/login/Login';
import NonMember from './components/login/NonMember';
import Join from './components/login/Join';
import Stores from './components/Stores';
import Tickets from './components/tickets/Tickets';
import TicketInfo from './components/tickets/TicketInfo';
import Theaters from './components/theaters/Theaters';
import TheatersAll from './components/theaters/TheatersAll';
import TheatersSpecial from './components/theaters/TheatersSpecial';
import Notice from './components/Notice';
import Movies from './components/movies/Movies';

// 관리자 페이지
import AdminLogin from './components/admin/AdminLogin';
import AdminRequest from './components/admin/AdminRequest';
import MovieManage from './components/admin/MovieManage';
import AdminMovieAdd from './components/admin/AdminMovieAdd';
import TheaterManage from './components/admin/TheaterManage';
import TheaterInput from './components/admin/TheaterInput';
// import TheaterUpdate from './components/admin/TheaterUpdate';
import Nav from './components/admin/Nav';
import NoticeManage from './components/admin/NoticeManage';
import NoticeCreate from './components/admin/NoticeCreate';
import NoticeDetail from './components/NoticeDetail';
import NoticeUpdate from './components/admin/NoticeUpdate';


// 사용자 레이아웃
function UserLayout() {
  return (
    <>
      <Header />
      <Outlet />
      <Footer />
    </>
  );
}


// 관리자 레이아웃
function AdminLayout() {
  return (
    <>
      <AdminHeader />
      <Nav />
      <Outlet />
      <AdminFooter />
    </>
  );
}


function App() {
  return (
    <>
      {/* 이미지 경로 추가를 위한 basename 경로 */}
      <BrowserRouter basename="/cgvbuild">
        <Routes>

          {/* 사용자 페이지 */}
          <Route element={<UserLayout />}>
            <Route path='/cgvbuild/' element={<Main />} />
            <Route path='/' element={<Main />} />
            <Route path='/login' element={<Login />} />
            <Route path='/nonmember' element={<NonMember />} />
            <Route path='/join' element={<Join />} />
            <Route path='/store' element={<Stores />} />
            <Route path='/tickets' element={<Tickets />} />
            <Route path='/ticketinfo' element={<TicketInfo />} />
            <Route path='/movies' element={<Movies />} />
            {/* 극장: 탭(Theaters) 안의 Outlet 에 하위 페이지가 나옵니다 */}
            <Route path='/theaters' element={<Theaters />}>
              <Route index element={<TheatersAll />} />
              <Route path='all' element={<TheatersAll />} />
              <Route path='special' element={<TheatersSpecial />} />
            </Route>
            <Route path='/notice' element={<Notice />} />
            <Route path='/notice/:n_no' element={<NoticeDetail />} />
          </Route>


          {/* 관리자 페이지 */}
          <Route element={<AdminLayout />}>
            <Route path='/admin' element={<AdminLogin />} />
            <Route path='/admin/request' element={<AdminRequest />} />
            <Route path='/admin/moviemanage' element={<MovieManage />} />
            <Route path='/admin/adminmovieadd' element={<AdminMovieAdd />} />
            <Route path='/admin/theatermanage' element={<TheaterManage />} />
            <Route path='/admin/theaterinput' element={<TheaterInput />} />
            <Route path='/admin/theaterUpdate/:ID' element={<TheaterInput />} />
            <Route path='/admin/noticeManage' element={<NoticeManage />} />
            <Route path='/admin/noticeManage/createnotice' element={<NoticeCreate />} />
            <Route path='/admin/noticeManage/:n_no' element={<NoticeUpdate />} />
          </Route>

        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
