import React from "react";
import "./app.css";
import List from "./List";
import Input from "./Input";

class App extends React.Component{

  state={
    tasks:['make coffee','go for jog','do coding'],
    currInput:""
  }

  handleCurrInput =(value)=>{
    this.setState({currInput:value})
  }

  handleTasks=()=>{
    this.setState({
    tasks:[...this.state.tasks,this.state.currInput],
    currInput :""
    })
  }

  deleteTask=(singleTask)=>{
    let currTaskArr=this.state.tasks;
    let filteredArray=currTaskArr.filter((element)=>{
    return element!==singleTask;
    })

    this.setState({tasks:filteredArray});
  }

  render=()=>{
    return (
      <div>
        
        <Input handleCurrInput={this.handleCurrInput} handleTasks={this.handleTasks} currInput={this.state.currInput} />
        <List tasks={this.state.tasks} deleteTask={this.deleteTask}/>
        
      </div>
    );
  }
};

export default App;
