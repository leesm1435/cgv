import React from 'react'
import Icecon from '../components/main/Icecon';
import MainContent from '../components/main/MainContent'
import Store from '../components/main/Store'
import Special from '../components/main/Special';
import Help from '../components/main/Help';
import Notice from '../components/main/Notice';
import ThumbSlider from '../components/main/Swiper';

function Main() {
  return (
    <div className='mainbackground'>
    {/* <MainContent /> */}
    <ThumbSlider />
    <Icecon />
    <Store />
    <Special/>
    <Notice/>
    <Help/>
    </div>
  )
}

export default Main