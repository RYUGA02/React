import './NewProduct.css'
import ProductForm from './ProductForm'

function NewProduct(props){

    function productForm(productObj){
        console.log("I am inside the New Product");
        props.onNewProduct(productObj);
    }
    return(
        <ProductForm onProductForm={productForm}></ProductForm>
    );
}

export default NewProduct;