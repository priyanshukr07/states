import React, { Component } from "react";

export class App extends Component {
  constructor() {
    super();
    this.state = {
      count: 0,
    };
  }

  handleIncrement = () => {
    this.setState((prevState) => ({
      count: prevState.count + 1,
    }));
  };

  handleDecrement = () => {
    this.setState((prevState) => {
      if (prevState.count > 0) {
        return { count: prevState.count - 1 };
      }
      return null;
    });
  };

  handleReset = () => {
    this.setState({ count: 0 });
  };

  render() {

    return (
      <div>
        <h1>State Variable : {this.state.count}</h1>
        <button onClick={this.handleIncrement}>Increment</button>
        <button onClick={this.handleDecrement}>Decrement</button>
        <button onClick={this.handleReset}>Reset</button>
      </div>
    );
  }
}

export default App;