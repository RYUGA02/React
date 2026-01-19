import React ,{useState} from 'react'
import './ProductItem.css'
import ProductDate from './ProductDate'
import Card from './Card'

function ProductItem(props) {
  
  const [title, setTitle] = useState(props.title);

    function clickHandler(){
      setTitle('Popcorn');
        console.log("Button is clicked!");
    }

    return (
  <Card>
  <div className="product-item">
    <ProductDate date={props.date} />
    <h2>{title}</h2>
  </div>
  <button onClick={clickHandler}>Add to Cart</button>
   </Card>
    );
}

export default ProductItem;