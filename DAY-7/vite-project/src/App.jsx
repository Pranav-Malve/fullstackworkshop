// import { useState } from "react";

// export default function App() {
//   const [count, setCount] = useState(50);
//   return (
//     <div className="flex flex-col items-center gap-6 mt-6">
//       <h1 className="text-2xl font-bold">Hello student</h1>
//       <p>Welcome to react</p>

//       <marquee key={count} scrollAmount={count} className="w-full text-9xl">
//         increse the speed {count} kmph.
//       </marquee>

//       <button
//         onClick={() => setCount((count) => count + 10)}
//         className="h-20 w-40 px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700"
//       >
//         INCREASE
//       </button>
//       <button
//         onClick={() => setCount((count) => count - 10)}
//         className="h-20 w-40 px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700"
//       >
//         DECREASE
//       </button>
//     </div>
//   );
// }

import Header from "./Header";
import Footer from "./Footer";

export default function App() {
  return (
    <div>
      <Header />
      <p className="text-6xl">this is main body</p>
      <Footer />
    </div>
  );
}
