const Todoitem =({id,todotext,totodate,}) =>{
  return <div className="container">
  <div className="form-control" id="exampleInputEmail1" aria-describedby="emailHelp">
   {todotext}
  </div>
  
  <div className="form-control" id="exampleInputEmail1" aria-describedby="emailHelp">
  {totodate}
  </div>
    <button type="button" class="btn btn-danger">Delete</button>
    </div>
}
export default Todoitem;