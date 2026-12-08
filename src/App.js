import './App.css';
import './style/Reset.css';
import { BrowserRouter, Routes, Route} from 'react-router-dom';
import Header from './layout/Header';
import Main from './layout/Main';
import Footer from './layout/Footer';
import Login from './components/Login';
import NonMember from './components/NonMember';
import Join from './components/Join'
import Stores from './components/Stores';
import Tickets from './components/Tickets';
import TicketInfo from './components/TicketInfo';
import Theaters from './components/Theaters';
import TheatersAll from './components/TheatersAll';
import TheatersSpecial from './components/TheatersSpecial';
import Notice from './components/Notice';
import Movies from './components/Movies';

function App() {
  return (
    <>
      <BrowserRouter>
        <Header />

        <Routes>
        <Route path='/' element={<Main />} />
        <Route path='/cgv/' element={<Main />} />
        <Route path='/cgvbuild/' element={<Main />} />
        <Route path='/login' element={<Login />} />
        <Route path='/nonmember' element={<NonMember />} />
        <Route path='/join' element={<Join />} />
        <Route path='/store' element={<Stores />} />
        <Route path='/tickets' element={<Tickets />} />
        <Route path='/ticketinfo' element={<TicketInfo />} />
        <Route path='/movies' element={<Movies />} />
        <Route path='/theaters' element={<Theaters />}>
          <Route index element={<TheatersAll />} />
          <Route path='special' element={<TheatersSpecial />} />
        </Route>
        <Route path='/notice' element={<Notice />} />

        </Routes>

        <Footer />
      </BrowserRouter>
    </>
  );
}

export default App;
