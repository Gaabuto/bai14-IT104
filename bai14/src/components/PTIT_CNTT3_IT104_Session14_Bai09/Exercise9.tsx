import React, { Component } from "react";

type State = {
  task: string;
  tasks: string[];
};

export default class Exercise9 extends Component<object, State> {
  constructor(props: object) {
    super(props);
    this.state = {
      task: "",
      tasks: [],
    };
  }

  handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    this.setState({ task: e.target.value });
  };

  addTask = () => {
    const { task, tasks } = this.state;
    if (!task.trim()) {
      console.log("Task trống!");
      return;
    }
    this.setState({ tasks: [...tasks, task], task: "" });
  };

  deleteTask = (index: number) => {
    if (window.confirm("Bạn có chắc muốn xóa?")) {
      const { tasks } = this.state;
      const newTasks = tasks.filter((_, i) => i !== index);
      this.setState({ tasks: newTasks });
    }
  };

  render() {
    const { task, tasks } = this.state;
    return (
      <div style={{ textAlign: "center", background: "#f9f9f9", minHeight: "100vh", padding: "20px" }}>
        <h2>Todo List</h2>
        <input
          type="text"
          value={task}
          onChange={this.handleChange}
          placeholder="Nhập công việc..."
        />
        <button onClick={this.addTask}>Thêm</button>

        <ul style={{ listStyle: "none", padding: 0, marginTop: "20px" }}>
          {tasks.map((t, i) => (
            <li key={i} style={{ marginBottom: "8px" }}>
              {t}{" "}
              <button onClick={() => this.deleteTask(i)}>Xóa</button>
            </li>
          ))}
        </ul>
      </div>
    );
  }
}
