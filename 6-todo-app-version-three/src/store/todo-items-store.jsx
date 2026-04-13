import {createContext, useReducer} from "react";

export const TodoItemsContext=createContext({
    todoItems:[],
    addNewItem:()=>{},
    deleteItem:()=>{},
});

const todoItemsReducer=(currrTodoItems,action)=>{

  let newTodoItems=currrTodoItems;
  if(action.type==="NEW_ITEM"){
    newTodoItems=[
      ...currrTodoItems,
      {
        name:action.payload.itemName,
      dueDate:action.payload.itemDueDate,
    }
    ]
  }else if(action.type==="DELETE_ITEM"){
    newTodoItems=currrTodoItems.filter(
      item=>item.name!==action.payload.itemName)
    
  }
  return newTodoItems;
}

const TodoItemsContextProvider=({children})=>{
    const [todoItems,dispatchTodoItems]=useReducer(todoItemsReducer,[]);

  const addNewItem=(itemName,itemDueDate)=>{
    const newItemAction={
      type:"NEW_ITEM",
      payload:{
        itemName,
        itemDueDate,
      }
    }
    dispatchTodoItems(newItemAction);

  }

  const deleteItem=(todoItemName)=>{
    
    const deleteItemAction={
      type:"DELETE_ITEM",
      payload:{
        itemName:todoItemName
      }
    }
    dispatchTodoItems(deleteItemAction);
  }

  return  <TodoItemsContext.Provider 
    value={{
      todoItems:todoItems,
      addNewItem:addNewItem,
      deleteItem:deleteItem,
    }}>
        {children}
    </TodoItemsContext.Provider>
}
export default TodoItemsContextProvider;