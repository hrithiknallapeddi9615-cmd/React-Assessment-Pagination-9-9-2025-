import React, { Component } from 'react';

export class ItemsList extends Component {
  render() {
    const { items } = this.props;
    return (
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    );
  }
}

export default ItemsList
