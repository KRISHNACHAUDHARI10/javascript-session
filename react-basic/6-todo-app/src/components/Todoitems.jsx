import Todoitem from "./Todoitem"
const Todoitems = ()=>{
  const todoitem=[{id:'1',todotext:'coding',totodate:'5-sept-2006'},
    {id:'2',todotext:'coding',totodate:'8-oct-2008'},
    {id:'3',todotext:'sprcking',totodate:'5-nov-2006'}
    
  ]   

return <>{
   todoitem.map(item => (  
  <Todoitem todotext={item.todotext} totodate={item.totodate} />))
  }
</>
}
export  default Todoitems;