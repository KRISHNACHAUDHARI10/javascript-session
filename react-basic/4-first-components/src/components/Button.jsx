import  './Button.css'




const Button =({btnType,btnText,handler})=>{
 
if (btnType === 'red'){
 return <button className="redd" onClick={handler}>{btnText}
 </button>
 
}   
else if(btnType === 'blue'){
  return<button className="bluee">{btnText}
  </button>
  

} 
else{
  return <button  className="greenn">{btnText}
  </button>
} 

   
}


export default Button;


