import React from "react";

class MyComp extends React.Component{

    state={
        someNumber:0,
    }

    render=()=>{
        return(
            <div>
                <button onClick={()=>{ this.setState({someNumber:this.state.someNumber+1})}}>increment</button>
                <button onClick={()=>{ this.setState({someNumber:this.state.someNumber-1})}}>decrement</button>
                {/* whenever the state changes, component is rendered */}
                <h1>{this.state.someNumber}</h1> 
            </div>
        )
    }


}

export default MyComp;