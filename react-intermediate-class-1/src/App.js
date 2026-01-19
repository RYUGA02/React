import logo from "./logo.svg";
import "./App.css";
import { useState } from "react";

function App() {
  // const [firstName,setFirstName] = useState("");
  // const [lastName,setLastName] = useState("");

  //  function changeFirstHandler(event){
  //   //  console.log("Printing the first name");
  //   //  console.log(event.target.value);
  //   setFirstName(event.target.value);

  //  }

  //  function changeLastHandler(event){
  //   // console.log("Printing the last name");
  //   // console.log(event.target.value);
  //   setLastName(event.target.value);
  //  }

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    comments: "",
    isVisible: true,
    mode: "",
    favCar:""
  });

  // console.log(formData.firstName);
  // console.log(formData.lastName);
  // console.log(formData.email);
  // console.log(formData.mode);
  // console.log(formData.comments);
  // console.log(formData.isVisible);
  // console.log(formData);

  function changeHandler(event) {
    const { type, name, value, checked } = event.target;  // Object De-constructing

    setFormData((prevFormData) => {
      return { ...prevFormData, [name]: type === "checkbox" ? checked : value };
    });
  }

  function submitHandler (event) {
    event.preventDefault();
    // printing  all  the data of formData
    console.log(formData);
  }

  return (
    <div className="App">
      <form onSubmit={submitHandler}>
        <input
          type="text"
          placeholder="first name"
          onChange={changeHandler}
          name="firstName"
          value={formData.firstName}
        />
        <br></br>
        <br></br>

        <input
          type="text"
          placeholder="last name"
          onChange={changeHandler}
          name="lastName"
          value={formData.lastName}
        />
     

      <br></br>
      <br></br>

      <input
        onChange={changeHandler}
        type="email"
        placeholder="Enter Your Email Here--"
        name="email"
        value={formData.email}
      />

      <br></br>
      <br></br>

      <textarea
        placeholder="Enter Your Comments"
        onChange={changeHandler}
        name="comments"
        value={formData.comments}
        id="isVisible"
      />

      <br></br>
      <br></br>

      <input
        type="checkbox"
        onChange={changeHandler}
        name="isVisible"
        checked={formData.isVisible}
      />
      <label htmlFor="isVisible">Am I visible?</label>

      <br></br>
      <br></br>

      <fieldset>
        <legend>Mode</legend>
        <input
            type="radio"
            onChange={changeHandler}
            name="mode"
            value="Online-mode"
            id="Online-mode"
            checked={formData.mode === "Online-mode"}
          />
          <label htmlFor="Online-mode">Online Mode</label>
          <br></br>
          <br></br>

          <input
            type="radio"
            onChange={changeHandler}
            name="mode"
            value="Offline-mode"
            id="Offline-mode"
            checked={formData.mode === "Offline-mode"}
          />
          <label htmlFor="Offline-mode">Offline Mode</label>
      </fieldset>

      <label htmlFor="favCar">Select Your Favourite Car:</label>
      <select name="favCar" id="favCar" value={formData.favCar} onChange={changeHandler}>
        <option value="Scorpio">Scorpio</option>
        <option value="Defender">Defender</option>
        <option value="Thar">Thar</option>
        <option value="Legend">Legend</option>
      </select>

      <br></br>
      <br></br>

      <button>Submit</button>
       </form>
    </div>

  );
}

export default App;
