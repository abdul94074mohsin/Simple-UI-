import React from 'react'
import "remixicon/fonts/remixicon.css"
import RightCard from './RightCard'

const RightContent = (props) => {
  return (
    <div id="right" className='h-full overflow-x-auto flex flex-nowrap gap-10 p-4 w-2/3'>
     
     {props.users.map(function(e,idx){
      return <RightCard key={idx} id={idx} img={e.img} tag={e.tag} color={e.color}/>
     })}
      
    </div>
  )
}

export default RightContent
