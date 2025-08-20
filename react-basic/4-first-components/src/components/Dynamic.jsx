
const Dynamic = ()=>{

const marks =[91,92,92,94,85,85];
const Studentscore =() =>{
  let sum =0
   for(let i=0; i<marks.length; i++){
    sum+=marks[i];
   }
   return sum/marks.length;
   
}


return <p>Scored of studetn is : - {Studentscore()} </p>
}

export default Dynamic;