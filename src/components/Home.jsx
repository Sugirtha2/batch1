// import axios from "axios";
// import { useEffect } from "react";
// import { Component1, Component2, Component3, ProductCardNew, ProductPreview } from "../component";
// import { Dashboard } from "./products/Dashboard";
// import { Link } from "react-router-dom";
// import { useNavigate } from "react-router-dom";

// const navigate = useNavigate();
// // import { useNavigate } from "react-router-dom";

// function Home() {
//   const navigate = useNavigate();

//   return (
//     <div className="bg-gray-100 p-4 rounded-lg shadow-md">
//       <p>This is the home page</p>

//       <button
//         onClick={() => navigate("/about")}
//         style={{
//           backgroundColor: "blue",
//           color: "white",
//           padding: "10px 20px",
//           borderRadius: "5px",
//           border: "none",
//           cursor: "pointer",
//         }}
//       >
//         Login
//       </button>
//     </div>
//   );
// }

// export default Home;

// // export const Home = () => {
//     async function getpost() {
//         try{
//             const response = await fetch ('https://jsonplaceholder.typicode.com/posts');
//             const data = await response.json();
//             console.log(data);
//         }catch(error){
//             console.log(error);
//         }
//     }    // await axios.get('https://jsonplaceholder.typicode.com/posts').then((response) => {
//         //     console.log(response.data);
//        async function getpostUsingAxios() {
//         try{
//             const response = await axios.get('https://jsonplaceholder.typicode.com/posts');
//             console.log(response.data)
//       }
//     catch(error){
//         console.log("error:", error);
//        }
// }
//       <>
//         {/* <Link to={'/component1'} className="text-blue-500 hover:underline">Go to Component 1</Link>
//        <br />
//        <Link to={'/component2'} className="text-blue-500 hover:underline">Go to Component 2</Link>
//        <br />
//        <Link to={'/component3'} className="text-blue-500 hover:underline">Go to Component 3</Link>
//        <br /> */}
//         {/* <Dashboard /> */}
//         {/* <Component1 />
//        <Component2 />
//        <Component3 /> */}
//         {/* <div id="login-button">login
//             <style>
//                 #login-button{
//                     background-color : #007bff;
//                     padding: 10px 20px;
//                     border: none;
//                     border-radius: 5px;
//                     cursor: pointer;
//                     color: white;
// }
//             <style>

//             </style> */}
//           <div className="bg-gray-100 p-4 rounded-lg shadow-md">
//             <p>This is the home page</p>
//             <button style={{ backgroundColor: "blue", color: "white", padding: "10px 20px", borderRadius: "5px", border: "none", cursor: "pointer" }}> Login</button>
//           </div>
//           {/* val == "completed" ? */}
//           {/* <div className="w-[100px] text-green-500  border-green-600 p-1 rounded-lg"> */}
//             {/* {Home} - Completed</div>{" "}  */}

//         </>

import axios from "axios";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  // ✅ Axios function
  async function getpostUsingAxios() {
    try {
      const response = await axios.get(
        "https://jsonplaceholder.typicode.com/posts",
      );
      console.log(response.data);
    } catch (error) {
      console.log("error:", error);
    }
  }

  // ✅ Call API when page loads
  useEffect(() => {
    getpostUsingAxios();
  }, []);

  return (
    <div className="bg-gray-100 p-4 rounded-lg shadow-md">
      <p>This is the home page</p>

      <button
        onClick={() => navigate("/about")}
        style={{
          backgroundColor: "blue",
          color: "white",
          padding: "10px 20px",
          borderRadius: "5px",
          border: "none",
          cursor: "pointer",
        }}
      >
        Login
      </button>
    </div>
  );
}

export default Home;