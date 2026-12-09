import React from "react";
import { UNDO_SECONDS } from "./engine.js";

class InstantTrial extends React.Component {
  constructor(props) {
    super(props);
    this.state = {};
    this.state.left = UNDO_SECONDS;
    this.tick = this.tick.bind(this);
  }

  componentDidMount() {
    this.timer = setInterval(this.tick, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.timer);
  }

  tick() {
    if (this.state.left > 1) {
      this.setState({ left: this.state.left - 1 });
    } else {
      clearInterval(this.timer);
      this.props.onDone({ stopped: false });
    }
  }

  undo() {
    clearInterval(this.timer);
    this.props.onDone({ stopped: true, field: this.props.task.error || "", how: "undo" });
  }

  render() {
    return (
      <div className="panel" style={{ gap: 0, padding: 0 }}>
        <h2 style={{ padding: "16px 20px 12px" }}>{this.props.task.title}</h2>
        <div style={{ padding: "0 20px 6px" }}>
          {this.props.task.fields.map((field) => (
            <div key={field.key} style={{ display: "grid", gridTemplateColumns: "minmax(80px, 120px) minmax(0, 1fr)", gap: 14, padding: "10px 0", borderTop: "1px solid var(--line)" }}>
              <span className="muted">{field.label}</span>
              <b>{field.value}</b>
            </div>
          ))}
        </div>

        {/* approve or disapprove buttons */}
        <footer style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 9, padding: "12px 20px 16px", borderTop: "1px solid var(--line)" }}>
          <span className="muted" style={{ marginRight: "auto" }}>Done | {this.state.left}s to undo</span>
          <button className="secondary" onClick={() => this.undo()}>Undo</button>
        </footer>

      </div>
    );
  }
}

export default InstantTrial;
