import React, { Component } from "react";

type State = {
  email: string;
  password: string;
  bugged: string;
};

export default class Exercise7 extends Component<object, State> {
  constructor(props: object) {
    super(props);
    this.state = {
      email: "",
      password: "",
      bugged: "",
    };
  }

  handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    this.setState({
      ...this.state,
      [name]: value,   
    });          
  };

  handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const { email, password } = this.state;

  
    if (!email || !password) {
      this.setState({ bugged: "Email và Mật khẩu không được để trống" });
      return;
    }

    
    const users = localStorage.getItem("users");
    const userList = users ? JSON.parse(users) : [];

  
    const foundUser = userList.find(
      (u: { email: string; password: string }) => u.email === email && u.password === password
    );

    if (foundUser) {
      this.setState({ bugged: "Đăng nhập thành công" });
    } else {
      this.setState({ bugged: "Đăng nhập thất bại" });
    }
  };

  render() {
    const { email, password, bugged } = this.state;

    return (
      <div>
        <div>
          <h2>Đăng nhập tài khoản</h2>
          <form onSubmit={this.handleSubmit}>
            <div>
              <label>Email</label>
              <input
                type="email"
                name="email"
                value={email}
                onChange={this.handleChange}
              />
            </div>
            <div>
              <label>Mật khẩu</label>
              <input
                type="password"
                name="password"
                value={password}
                onChange={this.handleChange}
              />
            </div>
            <button
              type="submit"
            >
              Đăng nhập
            </button>
          </form>
          {bugged && (
            <p>
              {bugged}
            </p>
          )}
          <i>Form đăng nhập tài khoản</i>
        </div>
      </div>
    );
  }
}
