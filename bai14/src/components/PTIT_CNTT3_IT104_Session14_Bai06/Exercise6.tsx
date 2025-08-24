import React, { Component } from "react";

type State = {
  gender: string;
  submittedGender: string;
};

export default class GenderForm extends Component<object, State> {
  constructor(props: object) {
    super(props);
    this.state = {
      gender: "", // giá trị người dùng chọn
      submittedGender: "", // giá trị hiển thị sau khi submit
    };
  }

  handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    this.setState({
      gender: event.target.value,
    });
  };

  handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    this.setState({
      submittedGender: this.state.gender,
    });
  };

  render() {
    return (
      <div>
        <form onSubmit={this.handleSubmit}>
          <h3>Giới tính:</h3>
          <label>
            <input
              type="radio"
              name="gender"
              value="Nam"
              checked={this.state.gender === "Nam"}
              onChange={this.handleChange}
            />
            Nam
          </label>
          <br />
          <label>
            <input
              type="radio"
              name="gender"
              value="Nữ"
              checked={this.state.gender === "Nữ"}
              onChange={this.handleChange}
            />
            Nữ
          </label>
          <br />
          <label>
            <input
              type="radio"
              name="gender"
              value="Khác"
              checked={this.state.gender === "Khác"}
              onChange={this.handleChange}
            />
            Khác
          </label>
          <br />
          <button type="submit">Submit</button>
        </form>

        {this.state.submittedGender && (
          <h3>Giới tính đã chọn: {this.state.submittedGender}</h3>
        )}
      </div>
    );
  }
}
