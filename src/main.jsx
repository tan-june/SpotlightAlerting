import React from "react";
import { createRoot } from "react-dom/client";
import Explanation from "./explanation/Explanation.jsx";
import Study from "./study/Study.jsx";
import "./styles.css";

class App extends React.Component {
  constructor(props) {
    super(props);
    this.state = {};
    this.state.view = "explanation";
  }

  render() {
    if (this.state.view === "study"){
      return <Study onOverview={() => this.setState({ view: "explanation" })} />;
    }
    else if (this.state.view === "explanation") {
      return <Explanation onStart={() => this.setState({ view: "study" })} />;
    }
  }
}

createRoot(document.getElementById("root")).render(<App />);
