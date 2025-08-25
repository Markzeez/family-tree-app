// Child Component (Car.jsx)
import React from "react";

const Car = ({name, description, price, image}) => {
  return (
    <div className="flex flex-col justify-between border-[#0f0f0f0] border-2 w-[300px] h-[300px] p-4 m-2">
      <img src={image} className="w-[150px] h-[150px]" alt="" />
      <h2 className="text-base">Name: {name} </h2>
        <p className="text-sm">Description: {description}</p>
        <p className="text-sm">Price: {price}</p>
      
    </div>
  );
};

export default Car;
