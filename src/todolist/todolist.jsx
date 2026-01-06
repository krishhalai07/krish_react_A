import React, {Component} from "react";
class Todolist extends Component{
    constructor(props){
        super(props);
        this.state={
            todos:[],
            inputvalue:"",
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
    
    deleteTodo =(id)=>{
        this.setState((prevState)=>({
            todos:prevState.todos.filter(todo => todo.id !== id)
        }));
    };
    render(){
        const {todos,inputvalue}=this.state;
        return(
           <>
           <br />
           <br />
           <input type="text" value={inputvalue} 
           onChange={this.handleInputChange} placeholder="Enter a text" />
           <br />
           <br />
           <button onClick={this.addTodo}>Add</button>
           <ul>
            {
                todos.map(todo => (
                    <li key={todo.id}>
                        {todo.text}
                        <button onClick={() => this.deleteTodo(todo.id)}>Delete</button>
                    </li>
                ))
            }
            </ul>
           </>
        )
    }
}
export default Todolist;