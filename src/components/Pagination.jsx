import React, { Component } from 'react';
import ItemsList from './ItemsList';

export class Pagination extends Component {
  constructor(props) {
    super(props);
    this.state = {
      items: Array.from({ length: 50 }, (_, i) => `Item ${i + 1}`),
      currentPage: 1,
      itemsPerPage: 5
    };
  }
  handlePageChange = (pageNumber) => {
    this.setState({ currentPage: pageNumber });
  };
  handlePrev = () => {
    this.setState((prevState) => ({
      currentPage: prevState.currentPage > 1 ? prevState.currentPage - 1 : 1
    }));
  };
  handleNext = () => {
    const totalPages = Math.ceil(this.state.items.length / this.state.itemsPerPage);
    this.setState((prevState) => ({
      currentPage: prevState.currentPage < totalPages ? prevState.currentPage + 1 : totalPages
    }));
  };

  render() {
    const { items, currentPage, itemsPerPage } = this.state;
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = items.slice(indexOfFirstItem, indexOfLastItem);
    const totalPages = Math.ceil(items.length / itemsPerPage);

    return (
      <div>
        <ItemsList items={currentItems} />
        <div style={{ marginTop: '20px' }}>
          <button onClick={this.handlePrev} disabled={currentPage === 1}>
            Prev
          </button>
          {Array.from({ length: totalPages }, (_, index) => (
            <button
              key={index + 1}
              onClick={() => this.handlePageChange(index + 1)}
              style={{
                margin: '0 5px',
                backgroundColor: currentPage === index + 1 ? '#007bff' : '#fff',
                color: currentPage === index + 1 ? '#fff' : '#000',
                border: '1px solid #ccc',
                padding: '5px 10px',
                cursor: 'pointer'
              }}
            >
              {index + 1}
            </button>
          ))}
          <button onClick={this.handleNext} disabled={currentPage === totalPages}>
            Next
          </button>
        </div>
      </div>
    );
  }
}

export default Pagination