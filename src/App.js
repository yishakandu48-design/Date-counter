import { useEffect, useReducer } from "react";
import Header from "./Header";
import styles from "./index.css";
import Main from "./Main";
const initialState = {
  questions: [],
  status: "Loading",
};
function reducer(state, action) {
  switch (action.type) {
    case "dataReceived":
      return {
        ...state,
        questions: action.payLoad,
      };
    default:
      return;
      throw new Error("Unknown");
  }
}
export default function App() {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(function () {
    fetch("http://localhost:8000/questions")
      .then((res) => res.json())
      .then((data) => dispatch({ type: "dataReceived", payLoad: data }))
      .catch((err) => console.log("error"));
  }, []);
  return (
    <div className="app">
      <Header />
      <Main>
        <p>15+1</p>
      </Main>
    </div>
  );
}
