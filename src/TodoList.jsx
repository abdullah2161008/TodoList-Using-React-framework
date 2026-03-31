import {useState} from "react";
import {v4 as uuid } from "uuid";


export default function TodoList(){
    const [todos,setTodos] = useState([{task:"sample-task",id:uuid(),isDone:false}]);
    let [newTodo,setNewTodo] = useState("");

    //by clicking btn this task executes and the todo from user was stored in todos list 
    let addNewTask = () =>{
         setTodos((prevTodos)=>{
            return [...prevTodos,{task:newTodo,id:uuid(),isDone:false}]
         });
         setNewTodo("");
    }

    //getting todo from user and updating the empty "" todo
    let updateTodoValue = (event) =>{
        setNewTodo(event.target.value);
    }

    let deleteTodo = (id) =>{
        setTodos((prevTodos)=> todos.filter((prevTodos)=> prevTodos.id != id));
    };

    let markAllDone = () => {
    setTodos((prevTodos) => {
        return prevTodos.map((todo) => {
            return {
                ...todo,
                isDone:true,
                };
            });
        });
    };

    let markAsDone = (id)=>{
        setTodos((prevTodos)=>
            prevTodos.map((todo)=>{
                if(todo.id == id){
                    return {
                        ...todo,
                        isDone:true,

                    };
                }else{
                    return todo;
                }
            })
        )
    }


    return (
        <div>
            <input onChange={updateTodoValue} placeholder="add a task" value={newTodo} type="text" />
            <button onClick={addNewTask}>Add task</button>

            <br /><br />
            <hr />
            <h4>Todo List</h4>
            <ul>
                {
                todos.map((todo)=>(
                    <li key={todo.id}>
                        <span style={todo.isDone ? {textDecoration:"line-through"}:{}}>
                            {todo.task}
                        </span>
                        <button onClick={()=> deleteTodo(todo.id)}>delete</button>
                        <button onClick={()=> markAsDone(todo.id)}>markAsDone</button>
                    </li>
                ))
                }
            </ul>
<br />
            <button onClick={markAllDone}>Mark All Done!</button>

        </div>
    )
}