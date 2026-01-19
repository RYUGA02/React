import logo from './logo.svg';
import './App.css';
import Products from './components/Products'
import NewProduct from './components/NewProduct'

function App() {
  const products = [
    {
      id: 1,
      title: 'Samsung',
      amount: 5000,
      date: new Date(2004, 3, 12)
    },
    {
      id: 2,
      title: 'Red Magic',
      amount: 20000,
      date: new Date(2009, 8, 10)
    },
    {
      id: 3,
      title: 'IQOO',
      amount: 17700,
      date: new Date(2013, 22, 6)
    },
    {
      id: 4,
      title: 'Motorola',
      amount: 3000,
      date: new Date(2014, 11, 5)
    }
  ];

  function newProduct (obj){
    console.log("I am inside the app.js and now printing the newProduct object.");
    console.log(obj);
  }
  return (
    <div>
      <NewProduct onNewProduct={newProduct}></NewProduct>
      <Products items={products}></Products>
    </div>
  );
}

export default App;
