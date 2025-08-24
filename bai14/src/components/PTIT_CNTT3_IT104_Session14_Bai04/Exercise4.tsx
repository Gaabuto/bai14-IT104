import React, { Component } from "react";

type State = {
  slogan: string;
};

export default class CompanyInfo extends Component<object, State> {
  constructor(props: object) {
    super(props);
    this.state = {
      slogan: "Học code để đi làm",
    };
  }
  handleChange = () => {
    this.setState({
      slogan: "Học code sẽ thành công, cố lên!",
    });
  };
  shouldComponentUpdate(): boolean {
      return false;
  }
  render() {
    return (
      <div>
        <h2>Slogan: {this.state.slogan}</h2>
        <button onClick={this.handleChange}>Change state</button>
      </div>
    );
  }
}
 