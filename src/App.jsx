import React, { Component } from 'react';
import Pagination from './components/Pagination';

export class App extends Component {
  render() {
    return (
      <div style={{ textAlign: 'center' }}>
        <h1>Pagination</h1>
        <Pagination />
      </div>
    );
  }
}

export default App

