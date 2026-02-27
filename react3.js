import React, { Component } from 'react';

class Counter extends Component {
  constructor(props) {
    super(props);
    this.state = {
      count: this.props.initialValue, // fixed prop name
    };
  }

  increment = () => {
    this.setState({ count: this.state.count + 1 }); // proper state update
  };

  render() {
    return (
      <div>
        <p>Count: {this.state.count}</p>
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

export default Counter;