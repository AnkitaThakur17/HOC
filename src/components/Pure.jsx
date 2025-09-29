// Parent.jsx
import React, { Component, PureComponent } from 'react';

// Normal Component
class NormalComp extends Component {
  render() {
    console.log("Normal Component Rendered");
    return <h3>Normal: {this.props.name}</h3>;
  }
}

// Pure Component
class PureComp extends PureComponent {
  render() {
    console.log("Pure Component Rendered");
    return <h3>Pure: {this.props.name}</h3>;
  }
}

export default class Parent extends Component {
  state = { name: "Ankita" };

  componentDidMount() {
    setInterval(() => {
      // Har 2 sec me same value set kar rahe hain
      this.setState({ name: "Ankita" });
    }, 2000);
  }

  render() {
    console.log("Parent Rendered");
    return (
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <h2> React PureComponent Demo</h2>
        <NormalComp name={this.state.name} />
        <PureComp name={this.state.name} />
      </div>
    );
  }
}
