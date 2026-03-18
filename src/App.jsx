import React from 'react'
import Section1 from "./components/Section1/section1"
import Section2 from "./components/Section2/section2"
const App = () => {

  const users=[
    {
      img:"https://plus.unsplash.com/premium_photo-1661641353075-f0eaf2d82aae?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      intro:"",
      color:"red",
      tag:"Sastisfied"
    },
    {
       img:"https://plus.unsplash.com/premium_photo-1673797038779-3f1dcc4dd562?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      intro:"",
      color:"green",
      tag:"UnderServed"
    },
    {
       img:"https://media.istockphoto.com/id/2193065392/photo/young-business-professionals-collaborating-in-a-modern-meeting-room.jpg?s=1024x1024&w=is&k=20&c=kEERak83iER3k1MUxHZyJKC_Vrdl7YSjh6Y80KWupbg=",
      intro:"",
      color:"yellow",
      tag:"UnderBanked"
    }
  ]
  return (
    <div>
    <Section1 users={users}/>
    <Section2 />
    </div>
  )
}

export default App
