import React, { useState } from 'react'
import '../style/Main.css'
import { Link } from 'react-router-dom'
import special from '../data/premiumTheaters.json'

function Special() {
  const [active, setActive] = useState(special[0].id)
  const imgPath = `${process.env.PUBLIC_URL}/images/PremiumTheaters`
  
  return (
    <div>
      <section className='specialWrap'>
        <h2>PREMIUM THEATER</h2>
        <ul className='movieWrap'>
          {special.map((item) => (
            <li
              key={item.id}
              className={active === item.id ? 'on' : ''}
              onClick={() => setActive(item.id)}
            >
              <img src={`${imgPath}/${item.tabImg}`} alt={item.name} />
              {active === item.id && (
                <Link to={item.link}>
                  <div className="textWrap">
                    <img src={`${imgPath}/${item.mainImg}`} alt="" />
                    <span className='sSmallTitle'>
                      {item.smallTitle}
                      <span className='sBigTitle'>
                        {item.bigTitle}
                      </span>
                    </span>
                    <p>{item.desc}</p>
                  </div>
                </Link>
              )}
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}

export default Special
