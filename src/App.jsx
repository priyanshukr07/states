import React, { Component } from "react";

export class App extends Component {
  constructor() {
    super();
    this.state = {
      count:0
    }
  }
  render() {
    let count = 0;

    let handleIncrement = () => {
      count = count + 1;
       this.state.count = this.state.count + 1
       
    };
    let handleDecrement = () => {
      count = count + 1;
      this.setState((prevState) => ({
      count: prevState.count - 1,
    }));
    };
    return (
      <div>
        <h1>Normal Variable : {count}</h1>
        <h1>State Variable : {this.state.count}</h1>
        <button onClick={handleIncrement}>Increment</button>
        <button onClick={handleDecrement}>Decrement</button>
      </div>
    );
  }
}

export default App;
