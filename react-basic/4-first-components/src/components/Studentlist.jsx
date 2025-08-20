const Studentlist = (props)=>{
 
  if(!props.students){
 
    return <p>no  studets</p>

  }
  
  console.log(props.students);
 
return<ol>{
  

      props.students.map(
     (students) =><li key={students}>{props.students}</li>


   )
  
  
}


</ol>

}


export default Studentlist;