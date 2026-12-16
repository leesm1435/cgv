import React from 'react'
import { Link } from "react-router-dom";
import '../style/StoresItem.css'

function StoreItem({ item }) {  
  return (
    <>
      <li>
        <Link to='/'>
          <img src={`${process.env.PUBLIC_URL}/images/${item.store_img}`} alt={item.store_name} />
          {item.best && <span>BEST</span>}
          <p className='Stores_itemName'>{item.store_name}</p>
          <p className='Stores_itemInfo'>{item.store_info}</p>
          <p className='Stores_itemPrice'>{Number(item.store_price).toLocaleString()}원</p>
        </Link>
      </li>
    </>
  )
}

export default StoreItem