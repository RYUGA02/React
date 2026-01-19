import { useState } from "react";

function App() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    country: "India",
    street: "",
    city: "",
    state: "",
    zip: "",
    comments: false,
    candidates: false,
    offers: false,
    notification: "Everything",
  });

  function changeHandler(e) {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  function submitHandler(e) {
    e.preventDefault();
    console.log(formData);
  }

  return (
    <div className="min-h-screen bg-gray-50 flex justify-center py-10 px-4">
      <form
        onSubmit={submitHandler}
        className="w-full max-w-3xl bg-white p-8 rounded-lg shadow"
      >
        <h2 className="text-xl font-semibold mb-6">Profile Settings</h2>

        {/* NAME */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium">First name</label>
            <input
              type="text"
              name="firstName"
              value={formData.firstName}
              onChange={changeHandler}
              className="mt-1 w-full border rounded-md px-3 py-2 focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium">Last name</label>
            <input
              type="text"
              name="lastName"
              value={formData.lastName}
              onChange={changeHandler}
              className="mt-1 w-full border rounded-md px-3 py-2 focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>
        </div>

        {/* EMAIL */}
        <div className="mt-6">
          <label className="block text-sm font-medium">Email address</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={changeHandler}
            className="mt-1 w-full border rounded-md px-3 py-2 focus:ring-2 focus:ring-indigo-500 outline-none"
          />
        </div>

        {/* COUNTRY */}
        <div className="mt-6">
          <label className="block text-sm font-medium">Country</label>
          <select
            name="country"
            value={formData.country}
            onChange={changeHandler}
            className="mt-1 w-full border rounded-md px-3 py-2 bg-white"
          >
            <option>India</option>
            <option>USA</option>
            <option>Germany</option>
            <option>France</option>
          </select>
        </div>

        {/* ADDRESS */}
        <div className="mt-6">
          <label className="block text-sm font-medium">Street address</label>
          <textarea
            name="street"
            value={formData.street}
            onChange={changeHandler}
            rows="3"
            className="mt-1 w-full border rounded-md px-3 py-2"
          />
        </div>

        {/* CITY STATE ZIP */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
          <input
            name="city"
            placeholder="City"
            value={formData.city}
            onChange={changeHandler}
            className="border rounded-md px-3 py-2"
          />
          <input
            name="state"
            placeholder="State"
            value={formData.state}
            onChange={changeHandler}
            className="border rounded-md px-3 py-2"
          />
          <input
            name="zip"
            placeholder="ZIP"
            value={formData.zip}
            onChange={changeHandler}
            className="border rounded-md px-3 py-2"
          />
        </div>

        {/* EMAIL SETTINGS */}
        <div className="mt-8">
          <p className="font-medium">By Email</p>

          {[
            ["comments", "Comments", "Get notified when someone posts a comment"],
            ["candidates", "Candidates", "Get notified when a candidate applies"],
            ["offers", "Offers", "Get notified when an offer is accepted"],
          ].map(([key, title, desc]) => (
            <div key={key} className="flex gap-3 mt-4">
              <input
                type="checkbox"
                name={key}
                checked={formData[key]}
                onChange={changeHandler}
                className="mt-1"
              />
              <div>
                <p className="font-medium text-sm">{title}</p>
                <p className="text-sm text-gray-500">{desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* RADIO */}
        <div className="mt-8">
          <p className="font-medium">Push Notifications</p>
          {["Everything", "Same as Email", "No Push Notifications"].map(
            (option) => (
              <label key={option} className="flex gap-3 mt-3">
                <input
                  type="radio"
                  name="notification"
                  value={option}
                  checked={formData.notification === option}
                  onChange={changeHandler}
                />
                <span>{option}</span>
              </label>
            )
          )}
        </div>

        {/* BUTTON */}
        <button
          type="submit"
          className="mt-8 bg-indigo-600 text-white px-6 py-2 rounded-md hover:bg-indigo-700"
        >
          Save
        </button>
      </form>
    </div>
  );
}

export default App;
