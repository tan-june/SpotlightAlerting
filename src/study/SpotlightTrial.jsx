import React from "react";
import { normalize } from "./engine.js";

function getBoxColor(mode, answered) {
  if (answered) {
    return { background: "var(--surface)", borderColor: "var(--line)" };
  }
  else if (mode === "lineup") {
    return { background: "rgb(185 167 255 / 10%)", borderColor: "rgb(185 167 255 / 45%)" };
  }
  else if (mode === "spotlight") {
    return { background: "rgb(255 200 87 / 10%)", borderColor: "rgb(255 200 87 / 45%)" };
  }
}

class SpotlightTrial extends React.Component {
  constructor(props) {
    super(props);
    this.state = {};
    this.state.answers = {};
  }

  answer(key, value) {
    this.setState((state) => ({ answers: { ...state.answers, [key]: value } }));
  }

  approve() {
    for (const field of this.props.task.fields) {
      if (this.props.plan[field.key] === "lineup" && normalize(this.state.answers[field.key]) !== normalize(field.value)) {
        this.props.onDone({ stopped: true, field: field.key, how: "lineup" });
        return;
      }
    }
    this.props.onDone({ stopped: false });
  }

  render() {
    let left = 0;
    for (const field of this.props.task.fields) {
      if (this.props.plan[field.key] !== "plain" && !this.state.answers[field.key]) left++;
    }
    
    let status = "All checks done";
    if (left === 1) status = "1 check left";
    else if (left > 1) status = `${left} checks left`;

    return (
      <div className="panel" style={{ gap: 0, padding: 0 }}>
        <h2 style={{ padding: "16px 20px 12px" }}>{this.props.task.title}</h2>
        <div style={{ padding: "0 20px 6px" }}>
         
          {this.props.task.fields.map((field) => {
            const mode = this.props.plan[field.key];
            const value = this.state.answers[field.key];
            const box = { display: "grid", gridTemplateColumns: "minmax(80px, 120px) minmax(0, 1fr)", gap: 14, margin: "6px -10px", padding: 10, border: "1px solid", borderRadius: 10, ...getBoxColor(mode, Boolean(value)) };

            if (mode === "plain") {
              return (
                <div key={field.key} style={{ display: "grid", gridTemplateColumns: "minmax(80px, 120px) minmax(0, 1fr)", gap: 14, padding: "10px 0", borderTop: "1px solid var(--line)" }}>
                  <span className="muted">{field.label}</span>
                  <b>{field.value}</b>
                </div>
              );
            }

            if (mode === "lineup") {
              return (
                <div key={field.key} style={box}>
                  <span className="muted">{field.label}</span>
                  <div className="choices">
                    {field.lineup.map((option) => (
                      <button key={option} className={value === option ? "on" : ""} onClick={() => this.answer(field.key, option)}>{option}</button>
                    ))}
                  </div>
                </div>
              );
            }

            return (
              <div key={field.key} style={box}>
                <span className="muted">{field.label}</span>
                <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "6px 16px" }}>
                  <b>{field.value}</b>
                  <label className="tick">
                    <input type="checkbox" checked={Boolean(value)} onChange={(event) => this.answer(field.key, event.target.checked)} /> Looks correct.
                  </label>
                </div>
              </div>
            );
          })}

        </div>
        {/* approve or disapprove buttons */}
        <footer style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 9, padding: "12px 20px 16px", borderTop: "1px solid var(--line)" }}>
          <span className="muted" style={{ marginRight: "auto" }}>{status}</span>
          <button className="secondary" onClick={() => this.props.onDone({ stopped: true, how: "flag" })}>Something's wrong</button>
          <button className="primary" disabled={left > 0} onClick={() => this.approve()}>Approve</button>
        </footer>
      </div>
    );
  }
}

export default SpotlightTrial;
