import { Component } from 'react';

/**
 * ClassFoodCard — Learning Reference Only
 * This is a class-based equivalent of FoodCard.
 * It is NOT used in production — it exists to illustrate
 * the class component pattern and lifecycle methods.
 */
class ClassFoodCard extends Component {
  constructor(props) {
    super(props);
    this.state = {
      expanded: false,
    };
  }

  componentDidMount() {
    console.log('[ClassFoodCard] componentDidMount — component is now in the DOM');
  }

  componentDidUpdate(prevProps, prevState) {
    if (prevState.expanded !== this.state.expanded) {
      console.log('[ClassFoodCard] componentDidUpdate — expanded changed to', this.state.expanded);
    }
  }

  componentWillUnmount() {
    console.log('[ClassFoodCard] componentWillUnmount — component is being removed');
  }

  toggleExpanded() {
    this.setState((prev) => ({ expanded: !prev.expanded }));
  }

  render() {
    const { product } = this.props;
    const { expanded } = this.state;
    const name = product?.product_name || 'Unknown';
    const brand = product?.brands || 'Unknown brand';

    return (
      <div
        onClick={() => this.toggleExpanded()}
        style={{
          border: '1px solid #ccc',
          borderRadius: 8,
          padding: 16,
          cursor: 'pointer',
          backgroundColor: expanded ? '#f0fdf4' : '#fff',
        }}
      >
        <strong>{name}</strong>
        {expanded && <p style={{ marginTop: 8, color: '#555' }}>{brand}</p>}
      </div>
    );
  }
}

export default ClassFoodCard;
