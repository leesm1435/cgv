import React from 'react'
import Icecon from '../components/main/Icecon';
import MainContent from '../components/main/MainContent'
import Store from '../components/main/Store'
import Special from '../components/main/Special';
import Help from '../components/main/Help';

function Main() {
  return (
    <>
    <MainContent />
    <Icecon />
    <Store />
    <Special/>
    <Help/>
    </>
  )
}

export default Main