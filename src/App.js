import { useEffect, useReducer } from "react";
import Header from "./Header";
import styles from "./index.css";
import Main from "./Main";
import Loader from "./Loader";
import Error from "./Error";

import { type } from "@testing-library/user-event/dist/type";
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
        status: "ready",
      };
    case "dataFailed":
      return {
        ...state,
        status: "error",
      };
    default:
      return;
      throw new Error("Unknown");
  }
}
export default function App() {
  const [{ status, questions }, dispatch] = useReducer(reducer, initialState);

  useEffect(function () {
    fetch("http://localhost:8000/questions")
      .then((res) => res.json())
      .then((data) => dispatch({ type: "dataReceived", payLoad: data }))
      .catch((err) =>
        dispatch({
          type: "dataFailed",
        }),
      );
  }, []);
  return (
    <div className="app">
      <Header />
      <Main>
        {status === "Loading" && <Loader />}
        {status === "error" && <Error />}
        {status === "ready" && <Loader />}
      </Main>
    </div>
  );
}
