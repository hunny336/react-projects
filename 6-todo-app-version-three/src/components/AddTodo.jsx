import { useState, useContext } from "react";
import { TodoItemsContext } from "../store/todo-items-store";
import { BiMessageAdd } from "react-icons/bi";

function AddTodo() {
  const {addNewItem} = useContext(TodoItemsContext);

  const [todoName,setTodoName]=useState("");
  const [dueDate,setDueDate]=useState("");

  const handleAddButtonClicked=(e)=>{
    e.preventDefault();
    addNewItem(todoName,dueDate);
    setDueDate("");
    setTodoName("")
  };

  return (
    <div className="container text-center">
      <form className="row kg-row" onSubmit={handleAddButtonClicked}>
      <div className="row kg-row">
        <div className="col-6">
          <input 
            type="text"
            value={todoName}
            placeholder="Enter Todo here"
            onChange={(e) => setTodoName(e.target.value)}
             
             />
        </div>
        <div className="col-4">
          <input 
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          
          />
        </div>
        <div className="col-2">
          <button type="submit" className="btn btn-success kg-button"
          >
            <BiMessageAdd />
          </button>
        </div>
      </div>
      </form>
    </div>
  );
}

export default AddTodo;
