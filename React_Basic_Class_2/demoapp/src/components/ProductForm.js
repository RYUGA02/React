import './ProductForm.css'
import React, {useState} from 'react'



function ProductForm(props){



const [newTitle, setTitle] =useState('');
const [newDate,setDate] = useState('');

     function titleChangeHandler(event){
        //  console.log(event.target.value);
         setTitle(event.target.value);
     }

     function dateChangeHandler(event){
        // console.log(event.target.value);
        setDate(event.target.value);
        console.log("Printing all the values:");
        // console.log(title);
        // console.log(date);
     }

     function submitHandler(event){
      event.preventDefault();

      const productobj = {
        title: newTitle,
        date:newDate
     }

     console.log(productobj);

     setTitle('');
     setDate('');

     console.log("I am inside the product form and taking the object to parent now!");
     props.onProductForm(productobj);
    }
    
    
        
    

    return(
        <div>
            <form onSubmit={submitHandler}>
                <div >
                    <label>title</label>
                    <input type='text'value={newTitle} onChange={titleChangeHandler}></input>
                </div>
                <div>
                    <label>date</label>
                    <input type='date'value={newDate} onChange={dateChangeHandler} min='2025-01-01' max='2025-12-12'></input>
                </div>
                <div>
                    <button>submit</button>
                </div>
            </form>
        </div>
    );

}

export default ProductForm;