import React,{Component} from "react";
class Callculator extends Component{
    constructor(props){
        super(props);
        this.state={
            display: "0",
            expression: "",
            previousValue: null,
            operation: null,
            waitingForOperand: false
        };
    }
    
    inputNumber=(num)=>{
        const {display, waitingForOperand, expression} = this.state;
        
        if(waitingForOperand){
            this.setState({
                display: String(num),
                expression: expression + num,
                waitingForOperand: false
            });
        } else {
            this.setState({
                display: display === "0" ? String(num) : display + num,
                expression: expression === "" ? String(num) : expression + num
            });
        }
    };
    
    inputOperation=(nextOperation)=>{
        const {display, previousValue, operation, expression} = this.state;
        const inputValue = parseFloat(display);
        
        if(previousValue === null){
            this.setState({
                previousValue: inputValue,
                expression: expression + " " + nextOperation + " "
            });
        } else if(operation){
            const currentValue = previousValue || 0;
            const newValue = this.calculate(currentValue, inputValue, operation);
            
            this.setState({
                display: String(newValue),
                previousValue: newValue,
                expression: expression + " " + nextOperation + " "
            });
        }
        
        this.setState({
            waitingForOperand: true,
            operation: nextOperation
        });
    };
    
    calculate=(firstValue, secondValue, operation)=>{
        switch(operation){
            case "+":
                return firstValue + secondValue;
            case "-":
                return firstValue - secondValue;
            case "*":
                return firstValue * secondValue;
            case "/":
                return firstValue / secondValue;
            default:
                return secondValue;
        }
    };
    
    performCalculation=()=>{
        const {display, previousValue, operation,} = this.state;
        const inputValue = parseFloat(display);
        
        if(previousValue !== null && operation){
            const newValue = this.calculate(previousValue, inputValue, operation);
            
            this.setState({
                display: String(newValue),
                
                previousValue: null,
                operation: null,
                waitingForOperand: true
            });
        }
    };
    
    clearEntry=()=>{
        this.setState({
            display: "0",
            expression: "",
            previousValue: null,
            operation: null,
            waitingForOperand: false
        });
    };
    
    render(){
        const {display, expression} = this.state;
        
        return(
            <div style={{textAlign: 'center', padding: '20px'}}>
                <h2>Calculator</h2>
                <div style={{border: '2px solid black', padding: '10px', marginBottom: '10px', minHeight: '50px', backgroundColor: 'white'}}>
                    {expression && (
                        <div style={{textAlign: 'right', fontSize: '12px', color: 'gray'}}>
                            {expression}
                        </div>
                    )}
                    <div style={{textAlign: 'right', fontSize: '20px'}}>
                        {display}
                    </div>
                </div>
                
                <button style={{width: '50px', height: '40px', margin: '2px'}} onClick={() => this.inputNumber(1)}>1</button>
                <button style={{width: '50px', height: '40px', margin: '2px'}} onClick={() => this.inputNumber(2)}>2</button>
                <button style={{width: '50px', height: '40px', margin: '2px'}} onClick={() => this.inputNumber(3)}>3</button>
                <button style={{width: '50px', height: '40px', margin: '2px'}} onClick={() => this.inputOperation("+")}>+</button> 
                <br/>
                <button style={{width: '50px', height: '40px', margin: '2px'}} onClick={() => this.inputNumber(4)}>4</button>
                <button style={{width: '50px', height: '40px', margin: '2px'}} onClick={() => this.inputNumber(5)}>5</button>
                <button style={{width: '50px', height: '40px', margin: '2px'}} onClick={() => this.inputNumber(6)}>6</button> 
                <button style={{width: '50px', height: '40px', margin: '2px'}} onClick={() => this.inputOperation("-")}>-</button>
                <br/>
                <button style={{width: '50px', height: '40px', margin: '2px'}} onClick={() => this.inputNumber(7)}>7</button>
                <button style={{width: '50px', height: '40px', margin: '2px'}} onClick={() => this.inputNumber(8)}>8</button>
                <button style={{width: '50px', height: '40px', margin: '2px'}} onClick={() => this.inputNumber(9)}>9</button>
                <button style={{width: '50px', height: '40px', margin: '2px'}} onClick={() => this.inputOperation("*")}>*</button>
                <br/>
                <button style={{width: '50px', height: '40px', margin: '2px'}} onClick={() => this.inputNumber(0)}>0</button>
                <button style={{width: '50px', height: '40px', margin: '2px'}} onClick={() => this.inputOperation("/")}>/</button>
                <button style={{width: '50px', height: '40px', margin: '2px'}} onClick={this.performCalculation}>=</button>
                <button style={{width: '50px', height: '40px', margin: '2px'}} onClick={this.clearEntry}>CE</button>
            </div>
        );
    }
}

export default Callculator;