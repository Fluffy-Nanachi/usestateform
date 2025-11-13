import { useState } from "react";
import "./App.css";

/*
  • useState:
      - React’s useState hook lets us create state variables inside a function component.
      - These variables store data that can change over time (like form inputs).
      - When state changes, React automatically re-renders the component to show the new data.

  • How inputs connect to state:
      - Each input’s "value" is tied (bound) to its state variable (like productName, price, description).
      - The "onChange" event updates that state whenever you type something.

  • How data changes when you type:
      - As you type in an input, the onChange handler calls the setState function (e.g., setPrice).
      - That updates the state variable with the new text.
      - React detects the state change and re-renders the component.

  • How everything updates automatically:
      - Because each input’s value depends on the state,
        the text box always displays whatever is currently stored in that state.
      - This is why React calls it a "Controlled Form" — the form is controlled by React’s state.
*/

function App() {
  // create a state variable for each inputr field

  const [productName, SetProductName] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");

  // this handles the form submission

  const handleSubmit = (event) => {
    event.preventDefault();
    const productData = { productName, price, description };
    console.log(productData);
  };

  return (
    // THE FORM

    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-md"
      >
        <h1 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
          Add New Product
        </h1>

        <input
          type="text"
          placeholder="Product Name"
          value={productName}
          onChange={(e) => SetProductName(e.target.value)}
          name="productName"
          className="w-full border border-gray-300 rounded-lg px-4 py-2 mb-4 focus:ring-2 focus:ring-blue-500 focus:outline-none"
        />

        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          name="price"
          className="w-full border border-gray-300 rounded-lg px-4 py-2 mb-4 focus:ring-2 focus:ring-blue-500 focus:outline-none"
        />

        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          name="description"
          className="w-full border border-gray-300 rounded-lg px-4 py-2 h-24 mb-6 resize-none focus:ring-2 focus:ring-blue-500 focus:outline-none"
        ></textarea>

        <button
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 rounded-lg transition-colors"
          type="submit"
        >
          Save Product
        </button>
      </form>
    </div>
  );
}

export default App;
