import AppName from "./components/AppName";
import AddTodo from "./components/AddTodo";
import WelcomeMessage from "./components/WelcomeMessage"
import "./App.css";
import TodoItems from "./components/TodoItems"
import TodoItemsContextProvider from "./store/todo-items-store";

function App() {
  
  //const [todoItems,setTodoItems]=useState([])
  

  //const defaultTodoItems=[{name:"Buy ghee", dueDate:"Today"}]

  return (
    <TodoItemsContextProvider>
    <center className="todo-container">
      <AppName />
      <AddTodo />
      <WelcomeMessage ></WelcomeMessage>
      <TodoItems ></TodoItems> 
    </center>
    </TodoItemsContextProvider>
  );
}

export default App;
