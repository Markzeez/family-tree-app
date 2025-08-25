// // Parent Component (App.jsx)
// import React from "react";
// import Product from "./Component/Product";

// export default function App() {
//   return (
//     <div>
    
//       {/* Passing props from parent to child */}
//       <Product name="Zara" description="Made in italy" price="300" image="https://res.cloudinary.com/dnyzybzho/image/upload/v1755778329/download_yfpgxi.avif" />
//       <Product name="Gucci" description="Made in italy" price="400" image='https://res.cloudinary.com/dnyzybzho/image/upload/v1755778378/download_1_akkidb.avif' />
//       <Product name="D&G" description="Made in italy" price="320" image='https://res.cloudinary.com/dnyzybzho/image/upload/v1755778477/shopping_u1ouyn.avif' />
//     </div>
//   );
// }

import React from 'react'
import Count from './Component/Count'
import Timer from './Component/Timer'


function App() {
  return (
    <>
    {/* <Count/> */}
    <Timer/>
    </>
  )
}

export default App