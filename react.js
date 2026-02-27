import React, { Component } from 'react';
import Counter from './Counter';
import Toggle from './Toggle';
import './App.css';

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      showCounter: true,
      counterInitial: 5,
    };
  }

  toggleCounter = () => {
    this.setState({ showCounter: !this.state.showCounter });
  };

  render() {
    return (
      <div className="App">
        <h1>Debug Demo</h1>
        <Toggle onToggle={this.toggleCounter} />
        {this.state.showCounter && (
          <Counter initialValue={this.state.counterInitial} />
        )}
      </div>
    );
  }
}

export default App;