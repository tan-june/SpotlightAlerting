import React from "react";
import { normalize } from "./engine.js";

class TypedTrial extends React.Component {
  constructor(props) {
    super(props);
    this.state = {};
    this.state.typed = "";
  }

  render() {
    const ready = normalize(this.state.typed) === normalize(this.props.task.typed.target);

    let boxColor = { borderColor: "var(--border)", background: "var(--surface-3)" };
    if (ready) {
      boxColor = { borderColor: "var(--line)", background: "var(--surface)" };
    }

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
          
          <div style={{ display: "grid", gridTemplateColumns: "minmax(80px, 120px) minmax(0, 1fr)", gap: 14, margin: "6px -10px", padding: 10, border: "1px solid", borderRadius: 10, ...boxColor }}>
            <span className="muted">Confirm</span>
            <input
              className="text-input"
              placeholder={`Type “${this.props.task.typed.target}” to confirm`}
              value={this.state.typed}
              onChange={(event) => this.setState({ typed: event.target.value })}
            />
          </div>
        </div>

        {/* approve or disapprove buttons */}
        <footer style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 9, padding: "12px 20px 16px", borderTop: "1px solid var(--line)" }}>
          <button className="secondary" style={{ marginLeft: "auto" }} onClick={() => this.props.onDone({ stopped: true, how: "flag" })}>Something's wrong</button>
          <button className="primary" disabled={!ready} onClick={() => this.props.onDone({ stopped: false })}>Approve</button>
        </footer>

      </div>
    );
  }
}

export default TypedTrial;
