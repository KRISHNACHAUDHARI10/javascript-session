import { useState } from 'react'

import viteLogo from '/vite.svg'  
import './App.css'
import Heding from './components/heding'
import Paregraph from './components/Paregraph'

import Dynamic from './components/Dynamic'
import Studentlist from './components/Studentlist'
import Randomnumber from './components/Randomnumber'
import Title from './components/Title'
import Button  from './components/Button'
 

function App() {

  const students =['rony','amitsomit','raja','poul'];
const newstudents =['om', 'krishna','rahul','raj'];
const onclickhandler =()=>{
  console.log("hello ia am krishna");
};


  return (
    <>
    
     <Studentlist  students={students}/>
     <Button  btnType="red" btnText="clikme"   handler={onclickhandler} />
     <Button  btnType="blue" btnText="delete" />
     <Button  btnText="click me"/>
       {/* <Heding />
       <Paregraph />
      
       <Dynamic />
      
       <Randomnumber /> */}
       <Title Titletext="i am passsing props argument" />
       <Title Titletext="i am passsing props argument"  />
       <Title Titletext="i am passsing props argument"  />
      {/* <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Officiis, cupiditate voluptatibus. Libero nobis ab laboriosam id atque numquam earum, tenetur, esse totam nemo voluptates. Commodi, suscipit. Ipsum eligendi expedita saepe!</p> */}
      <Studentlist students={newstudents} />   
      </>
  )
}

export default App;
