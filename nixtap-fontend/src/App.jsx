import axios from "axios";
import { useState } from "react";
import "./App.css";

import Header from "./components/Header";
import BusinessForm from "./components/BusinessForm";
import BusinessCard from "./components/BusinessCard";

function App() {
  // Stores data entered in the form
  const [formData, setFormData] = useState({
    name: "",
    designation: "",
    company: "",
    email: "",
    phone: "",
    website: "",
    linkedin: "",
    github: "",
  });

  // Stores data shown on the business card
  const [cardData, setCardData] = useState({
    name: "",
    designation: "",
    company: "",
    email: "",
    phone: "",
    website: "",
    linkedin: "",
    github: "",
  });

  // Update form data
  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  // Copy form data to business card
  const generateCard = async () => {
  // Show the card preview
  setCardData(formData);

  try {
    const response = await axios.post(
      "http://localhost:8080/api/cards",
      formData
    );

    console.log("Saved Successfully:", response.data);

    alert("Business Card Saved Successfully!");
  } catch (error) {
    console.error(error);

    alert("Failed to Save Business Card");
  }
};
  return (
    <div className="App">
      <Header />

      <div className="container">
        <BusinessForm
          formData={formData}
          handleChange={handleChange}
          generateCard={generateCard}
        />

        <BusinessCard cardData={cardData} />
      </div>
    </div>
  );
}

export default App;
