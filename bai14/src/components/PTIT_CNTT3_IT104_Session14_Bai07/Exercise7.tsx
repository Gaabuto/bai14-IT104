import React, { Component, createRef } from "react";

type State = {
  name: string;
  email: string;
  password: string;
  phone: string;
  message: string;
};

export default class Exercise08 extends Component<object, State> {
  nameInputRef = createRef<HTMLInputElement>();

  constructor(props: object) {
    super(props);
    this.state = {
      name: "",
      email: "",
      password: "",
      phone: "",
      message: "",
    };
  }

  componentDidMount() {
    this.nameInputRef.current?.focus();
  }

  handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    this.setState({ ...this.state, [name]: value });
  };

  handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const { name, email, password, phone } = this.state;

    if (!name || !email || !password) {
      this.setState({ message: "Tên, Email và Mật khẩu không được để trống" });
      return;
    }
    
    const users = JSON.parse(localStorage.getItem("users") || "[]");

    
    const exists = users.find((u: State) => u.email === email);

    if (exists) {
      this.setState({ message: "Email không được phép trùng" });
      return;
    }


    users.push({ name, email, password, phone });
    localStorage.setItem("users", JSON.stringify(users));

    this.setState({
      name: "",
      email: "",
      password: "",
      phone: "",
      message: "Đăng ký thành công",
    });

    this.nameInputRef.current?.focus();
  };

  render() {
    const { name, email, password, phone, message } = this.state;
    return (
      <div>
        <h2>Đăng ký tài khoản</h2>
        <form onSubmit={this.handleSubmit}>
          <div>
            <label>Tên sinh viên</label>
            <input
              type="text"
              name="name"
              value={name}
              ref={this.nameInputRef}
              onChange={this.handleChange}
            />
          </div>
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
          <div>
            <label>Số điện thoại</label>
            <input
              type="text"
              name="phone"
              value={phone}
              onChange={this.handleChange}
            />
          </div>
          <button type="submit">Đăng ký</button>
        </form>
        {message && <p>{message}</p>}
      </div>
    );
  }
}
