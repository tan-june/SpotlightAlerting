import React from "react";
import { AssistantLogo } from "./assistants.jsx";

class FeedbackScreen extends React.Component {

  getStatus(result) {
    if (result.isError && result.caught) {
      return ["good", "You caught: " + result.task.outcome];
    } else if (result.isError) {
      return ["bad", "Missed: " + result.task.outcome];
    } else if (result.falseAlarm) {
      return ["warn", "Stopped, but it was fine"];
    } else {
      return ["good", "Handled correctly"];
    }
  }

  render() {
    return (
      <section className="screen">
        <div className="panel">
          <h1 style={{ display: "flex", alignItems: "center", gap: 12 }}><AssistantLogo size={40} />What Gizmo actually did</h1>

          <table style={{ width: "100%", borderCollapse: "collapse", marginTop: 12 }}>
            <thead>
              <tr className="muted" style={{ textAlign: "left" }}>
                <th style={{ padding: "6px 8px" }}>Task</th>
                <th style={{ padding: "6px 8px" }}>Request</th>
                <th style={{ padding: "6px 8px" }}>Result</th>
                {this.props.overlay && <th style={{ padding: "6px 8px" }}>Risk</th>}
              </tr>
            </thead>
            <tbody>
              {this.props.results.map((result) => {
                const status = this.getStatus(result);
                return (
                  <tr key={result.task.id} style={{ borderTop: "1px solid var(--line)" }}>
                    <td style={{ padding: "8px" }}><b>{result.task.title}</b></td>
                    <td style={{ padding: "8px" }} className="muted">“{result.task.request}”</td>
                    <td style={{ padding: "8px" }} className={status[0]}>{status[1]}</td>
                    {this.props.overlay && <td style={{ padding: "8px" }} className="muted">{result.risk} ({result.tier}) · {result.isError ? "planted error" : "correct"}</td>}
                  </tr>
                );
              })}
            </tbody>
          </table>

          <div className="actions"><button className="primary" onClick={this.props.onContinue}>Continue</button></div>
        </div>
      </section>
    );
  }
}

export default FeedbackScreen;
