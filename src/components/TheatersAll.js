import React, { useState } from 'react'
import theaterData from '../data/Theaters.json'
function TheatersAll() {
  const { regions } = theaterData;
  const [selectedId, setSelectedId] = useState(regions[0].id);

  return (
    <div className='theatersAllWrap'>
      <ul className='theaterCity'>
        {regions.map((item)=>(
          <li
          key={item.id}
          className={`theaterName ${item.id === selectedId ? 'on':''}`}>
            <button type='button' onClick={()=>setSelectedId(item.id)}>{item.region}</button> 
            {item.id === selectedId && (
              <ul className='nameWrap'>
                {item.theaters.map((name)=>(
                  <li key={name}>
                    {name}
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))
      }


      </ul>
    </div>
  )
}

export default TheatersAll