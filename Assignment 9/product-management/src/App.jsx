
 // Import Axios to send API requests
import "./App.css";
import axios from "axios";

// Import useState to store and update data in React
import { useState } from "react";

function App() {

  // State to store the list of products
  // Initially, the products list is empty
  const [products, setProducts] = useState([]);

  // State to store success or error messages
  const [message, setMessage] = useState("");

  // API URL
  const API_URL = "https://jsonplaceholder.typicode.com/posts";


  // 1. GET API - Fetch Products
  async function getProducts() {

    try {

      // Send GET request to fetch all products
      const response = await axios.get(API_URL);

      // Print received product data in console
      console.log(response.data);

      // Store received products in React state
      setProducts(response.data);

      // Display success message
      setMessage("Products fetched successfully!");

    }
    catch (error) {

      // Print error in console
      console.log(error);

      // Display error message
      setMessage("Error fetching products");

    }

  }


  // 2. POST API - Add Product
  async function addProduct() {

    try {

      // Send POST request to add a new product
      // Second argument contains product details
      const response = await axios.post(API_URL,
        {
          title: "Wireless Headphones",
          body: "Bluetooth headphones with noise cancellation"
        }
      );

      // Print newly created product
      console.log(response.data);

      // Add new product to existing products array
      // ...products copies all existing products
      // response.data contains the newly created product
      setProducts([...products, response.data]);

      // Display success message
      setMessage("Product added successfully!");

    }
    catch (error) {

      // Print error in console
      console.log(error);

      // Display error message
      setMessage("Error adding product");

    }

  }


  // 3. PUT API - Update Product
  async function updateProduct() {

    try {

      // Send PUT request to update product whose ID is 1
      const response = await axios.put(API_URL + "/1",
        {
          title: "Updated Laptop",
          body: "Laptop with 16GB RAM and 512GB SSD"
        }
      );

      // Print updated product details
      console.log(response.data);

      // map() checks every product in the existing array
      // If product ID is 1, replace it with updated data
      // Otherwise, keep the existing product unchanged
      setProducts(
        products.map(product =>
          product.id === 1 ? response.data : product
        )
      );

      // Display success message
      setMessage("Product updated successfully!");

    }
    catch (error) {

      // Print error in console
      console.log(error);

      // Display error message
      setMessage("Error updating product");

    }

  }


  // 4. DELETE API - Delete Product
  async function deleteProduct() {

    try {

      // Send DELETE request to delete product whose ID is 1
      await axios.delete(API_URL + "/1");

      // Print success message in console
      console.log("Product deleted successfully");

      // filter() creates a new array
      // It removes the product whose ID is 1
      setProducts(
        products.filter(product => product.id !== 1)
      );

      // Display success message
      setMessage("Product deleted successfully!");

    }
    catch (error) {

      // Print error in console
      console.log(error);

      // Display error message
      setMessage("Error deleting product");

    }

  }


  // JSX - Display Output in Browser
  return (

    <div className="container">

      {/* Main heading */}
      <h1>Product Management System</h1>


      {/* Button to execute GET API */}
      <button className="fetch-btn" onClick={getProducts}>
        Fetch Products
      </button>


      {/* Button to execute POST API */}
      <button className="add-btn" onClick={addProduct}>
        Add Product
      </button>


      {/* Button to execute PUT API */}
      <button className="update-btn" onClick={updateProduct}>
        Update Product
      </button>


      {/* Button to execute DELETE API */}
      <button className="delete-btn" onClick={deleteProduct}>
        Delete Product
      </button>


      {/* Display success or error message */}
      <h3 className="message">{message}</h3>


      {/* Product List heading */}
      <h2>Product List</h2>


      {/* map() loops through the products array */}
      {/* It creates a separate div for every product */}
      {products.map(product => (

        // key helps React identify each product uniquely
        <div className="product" key={product.id}>

          {/* Display Product ID */}
          <p>
            <strong>ID:</strong> {product.id}
          </p>


          {/* Display Product Name */}
          {/* title property is used as Product Name */}
          <p>
            <strong>Product Name:</strong> {product.title}
          </p>


          {/* Display Product Description */}
          {/* body property is used as Description */}
          <p>
            <strong>Description:</strong> {product.body}
          </p>


          {/* Horizontal line between products */}
          <hr />

        </div>

      ))}

    </div>

  );

}


// Export App component
export default App;
