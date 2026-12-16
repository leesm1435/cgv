import React, { useState } from 'react'
import theaterData from '../../data/Theaters.json'
import {useNavigate} from 'react-router'
function TheatersAll() {
  const { regions } = theaterData;
  const [selectedId, setSelectedId] = useState(regions[0].id);
  const navigate = useNavigate()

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
                  <li key={name} onClick={()=>{navigate('/404')}}>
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