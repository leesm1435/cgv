import React from 'react'
import Icecon from '../components/Icecon';
import MainContent from '../components/MainContent'
import Store from '../components/Store'
import Special from '../components/Special';
import Help from '../components/Help';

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