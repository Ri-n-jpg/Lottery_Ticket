import React from "react";
import {useState} from "react";
import { v4 as uuidv4 } from 'uuid';
import "./TodoApp.css"; // optional if using external CSS

export default function TodoApp() {
    let [todos,setTodos]=useState([{task:"sample task",id:uuidv4(),isDone:false}]);
    let [newTodo,setNewTodo]=useState("");
    let addNewTask =()=>{
        setTodos([...todos,{task:newTodo,id:uuidv4(),isDone:false}]);
  setNewTodo("");
    }
    let updateTodo=(event)=>{
        setNewTodo(event.target.value);
    };
    let deleteTodo=(id)=>{
setTodos(todos.filter((todo)=>todo.id!==id));
    };
    let MarkallDone=()=>{
        setTodos(todos.map((todo)=>{
             return { ...todo, isDone: true };
        }))};
        let MarkasDone=(id)=>{
            setTodos(todos.map((todo)=>{
                if(todo.id==id){
                   return { ...todo, isDone: true };
                }
                else{
                    return todo;
                }
            }))
        }
    
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>TodoApp</h1>
      <input type="text" placeholder="Add todo" value={newTodo} onChange={updateTodo} style={styles.input} />
      <button onClick={addNewTask}  style={styles.button}>Add</button>
      <ul>
{todos.map((todo)=>{
   return <li key={todo.id}>
    <span style={todo.isDone ? { textDecoration: "line-through" } : {}}>
  {todo.task}
</span>
    <button onClick={()=>
        deleteTodo(todo.id)}>delete</button>
        <button onClick={()=>
        MarkasDone(todo.id)}>MarkasDone</button></li>
})}
 
   
      </ul>
      <br></br>
<button onClick={MarkallDone}>MarkallDone</button>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    minHeight: "100vh",
    backgroundColor: "#f0f0f0",
    fontFamily: "Arial, sans-serif",
  },
  title: {
    color: "#333",
    marginBottom: "20px",
  },
  input: {
    width: "300px",
    padding: "10px",
    fontSize: "18px", // increases input text size
    borderRadius: "5px",
    border: "1px solid #ccc",
    marginBottom: "20px",
  },
  button: {
    padding: "10px 20px",
    fontSize: "16px",
    borderRadius: "5px",
    border: "none",
    backgroundColor: "#007bff",
    color: "white",
    cursor: "pointer",
    transition: "background-color 0.3s",
  },
};
