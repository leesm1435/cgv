import React from 'react'
import Icecon from '../components/main/Icecon';
import MainContent from '../components/main/MainContent'
import Store from '../components/main/Store'
import Special from '../components/main/Special';
import Help from '../components/main/Help';
import MainNotice from '../components/main/MainNotice';
import ThumbSlider from '../components/main/Swiper';

function Main() {
  return (
    <div className='mainbackground'>
    {/* <MainContent /> */}
    <ThumbSlider />
    <Icecon />
    <Store />
    <Special/>
    <MainNotice/>
    <Help/>
    </div>
  )
}

export default Main