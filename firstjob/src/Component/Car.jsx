// Child Component (Car.jsx)
import React from "react";

const Car = (props) => {
  return (
    <div>
      <h2>My {props.brand} Car</h2>
      <p>It is {props.color} and was made in {props.year}.</p>
    </div>
  );
};

export default Car;
