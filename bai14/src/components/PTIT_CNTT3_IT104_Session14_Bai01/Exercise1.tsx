import React, { Component } from 'react';

type State = {
  userName: string;
};

export default class Exercise01 extends Component<object, State> {
  constructor(props: object) {
    super(props);
    this.state = {
      userName: ''
    };
  }


  componentDidMount() {

    this.setState({
      userName: "Nguyễn Văn A"
    });
  }

  render() {
    return (
      <div>
        <h2>Xin chào, tôi là: {this.state.userName}</h2>
      </div>
    );
  }
}
