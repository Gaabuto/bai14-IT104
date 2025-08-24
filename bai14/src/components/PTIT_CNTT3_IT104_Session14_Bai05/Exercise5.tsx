import React, { Component } from 'react'
type InitialState = {
    productCode:string,
    productName:string,
    price:number,
    quantity:number,
}
export default class Exercise5 extends Component<object, InitialState> {
    constructor(props: object) {
        super(props)
        this.state = {
            productCode: '',
            productName: '',
            price: 0,
            quantity: 0,
        }
    }
    handleChange = (event:React.ChangeEvent<HTMLInputElement>) => {
        const {name, value} = event.target
        this.setState({
            ...this.state,
            [name]: value
        })
    }
    handleSubmit = (event:React.FormEvent<HTMLFormElement>) => {
        event.preventDefault()
    }


  render() {
    return (
      <div>
        <form action="" onSubmit={this.handleSubmit}>
            <label htmlFor="productCode">Product Code</label><br />
            <input type="text" id="productCode" name="productCode" onChange={this.handleChange} /><br />
            <label htmlFor="productName">Product Name</label><br />
            <input type="text" id="productName" name="productName" onChange={this.handleChange} /><br />
            <label htmlFor="price">Price</label><br />
            <input type="number" id="price" name="price" onChange={this.handleChange} /><br />
            <label htmlFor="quantity">Quantity</label><br />
            <input type="number" id="quantity" name="quantity" onChange={this.handleChange} />  <br />
            <button type="submit">Đăng ký</button>
        </form>        
      </div>
    )
  }
}
