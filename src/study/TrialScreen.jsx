import React from "react";
import { AssistantLogo } from "./assistants.jsx";
import InstantTrial from "./InstantTrial.jsx";
import OneClickTrial from "./OneClickTrial.jsx";
import TypedTrial from "./TypedTrial.jsx";
import SpotlightTrial from "./SpotlightTrial.jsx";

class TrialScreen extends React.Component {
  render() {

    let screen;
    if (this.props.screen === "feedback") {
      screen = <div className={`panel ${this.props.feedback[0]}`} style={{ padding: "22px 20px", fontSize: 15, fontWeight: 650 }}>{this.props.feedback[1]}</div>;
    } else if (this.props.block.condition === "instant") {
      screen = <InstantTrial key={`${this.props.block.n}-${this.props.trial.i}`} task={this.props.trial.task} onDone={this.props.onDone} />;
    } else if (this.props.block.condition === "oneclick") {
      screen = <OneClickTrial key={`${this.props.block.n}-${this.props.trial.i}`} task={this.props.trial.task} onDone={this.props.onDone} />;
    } else if (this.props.block.condition === "typed") {
      screen = <TypedTrial key={`${this.props.block.n}-${this.props.trial.i}`} task={this.props.trial.task} onDone={this.props.onDone} />;
    } else if (this.props.block.condition === "spotlight") {
      screen = <SpotlightTrial key={`${this.props.block.n}-${this.props.trial.i}`} task={this.props.trial.task} plan={this.props.trial.plan} onDone={this.props.onDone} />;
    }
    
    return (
      <section className="screen">
        <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 16px", background: "var(--soft)", border: "1px solid #bfdbfe", borderRadius: 12 }}>
          <AssistantLogo size={28} />
          <p style={{ fontSize: 15, fontWeight: 600 }}>You asked Gizmo: “{this.props.trial.task.request}”</p>
        </div>
        {screen}
      </section>
    );
  }
}

export default TrialScreen;