import React, { Component } from "react";

type State = {
  company: string;
};

export default class CompanyInfo extends Component<object, State> {
  constructor(props: object) {
    super(props);
    this.state = {
      company: "Rikkei Academy",
    };
  }
  handleChange = () => {
    this.setState({
      company: "RikkeiSoft",
    });
  };

  render() {
    return (
      <div>
        <h2>Company: {this.state.company}</h2>
        <button onClick={this.handleChange}>Change state</button>
      </div>
    );
  }
}
