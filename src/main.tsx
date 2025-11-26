import React from "react";
import ReactDOM from "react-dom";
import App from "./App";
import API_BASE_URL from "./config/apiConfig";
import "./index.css";

// Example: Test API connection
fetch(`${API_BASE_URL}/api/test`)
  .then((response) => response.json())
  .then((data) => console.log("Backend Test Response:", data))
  .catch((error) => console.error("Error connecting to backend:", error));

ReactDOM.render(<App />, document.getElementById("root"));
