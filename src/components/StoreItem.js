import React from 'react'
import { Link } from "react-router-dom";
import '../style/StoresItem.css'

function StoreItem({ item }) {
  return (
    <>
      <li>
        <Link to='/'>
          <img src={`${process.env.PUBLIC_URL}${item.img}`} alt={item.name} />
          {item.best && <span>BEST</span>}
          <p className='Stores_itemName'>{item.name}</p>
          <p className='Stores_itemInfo'>{item.info}</p>
          <p className='Stores_itemPrice'>{item.price}</p>
        </Link>
      </li>
    </>
  )
}

export default StoreItem