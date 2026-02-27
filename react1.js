import React, { Component } from 'react';

class Counter extends Component {
  constructor(props) {
    super(props);
    // Bug: using props incorrectly (should be props.initialValue)
    this.state = {
      count: this.props.initial, // typo: 'initial' instead of 'initialValue'
    };
  }

  increment = () => {
    // Bug: mutating state directly (should use setState)
    this.state.count += 1;
    this.forceUpdate(); // hack to force re-render, but not correct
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