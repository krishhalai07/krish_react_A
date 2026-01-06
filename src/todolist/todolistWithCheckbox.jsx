import React, {Component} from "react";

class TodolistWithCheckbox extends Component{
    constructor(props){
        super(props);
        this.state={
            todos:[],
            inputvalue:"",
            filter: "all"
        };
    }
    
    handleInputChange=(e)=>{
        this.setState({
            inputvalue:e.target.value
        });
    };
    
    addTodo =()=>{
        if(this.state.inputvalue.trim()=="") return;
        const newtodo={
            id:Date.now(),
            text:this.state.inputvalue,
            completed:false
        };
        this.setState((prevState)=>({
            todos:[...prevState.todos,newtodo],
            inputvalue:"",
        }));
    };
    
    toggleComplete=(id)=>{
        this.setState((prevState)=>({
            todos: prevState.todos.map(todo => 
                todo.id === id ? {...todo, completed: !todo.completed} : todo
            )
        }));
    };
    
    deleteTodo=(id)=>{
        this.setState((prevState)=>({
            todos: prevState.todos.filter(todo => todo.id !== id)
        }));
    };
    
    setFilter=(filter)=>{
        this.setState({filter});
    };
    
    getFilteredTodos=()=>{
        const {todos, filter} = this.state;
        if(filter === 'completed') return todos.filter(todo => todo.completed);
        if(filter === 'pending') return todos.filter(todo => !todo.completed);
        return todos;
    };
    
    clearCompleted=()=>{
        this.setState((prevState)=>({
            todos: prevState.todos.filter(todo => !todo.completed)
        }));
    };
    
    render(){
        const {inputvalue, filter, todos} = this.state;
        const filteredTodos = this.getFilteredTodos();
        const completedCount = todos.filter(todo => todo.completed).length;
        
        return(
           <>
           <h1>Todo List with Checkbox</h1>
           <input 
               type="text" 
               value={inputvalue} 
               onChange={this.handleInputChange} 
               placeholder="Enter a todo" 
           />
           <button onClick={this.addTodo}>Add</button>
           <br /><br />
           
           <div>
               Total: {todos.length} | Completed: {completedCount} | Pending: {todos.length - completedCount}
           </div>
           <br />
           
           <button onClick={() => this.setFilter('all')}>All</button>
           <button onClick={() => this.setFilter('pending')}>Pending</button>
           <button onClick={() => this.setFilter('completed')}>Completed</button>
           {completedCount > 0 && <button onClick={this.clearCompleted}>Clear Completed</button>}
           <br /><br />
           
           <ul>
            {
                filteredTodos.map(todo => (
                    <li key={todo.id}>
                        <input 
                            type="checkbox"
                            checked={todo.completed}
                            onChange={() => this.toggleComplete(todo.id)}
                        />
                        <span style={{color: todo.completed ? 'green' : 'black'}}>
                            {todo.text}
                        </span>
                        <button onClick={() => this.deleteTodo(todo.id)}>Delete</button>
                    </li>
                ))
            }
            </ul>
           </>
        )
    }
}

export default TodolistWithCheckbox;