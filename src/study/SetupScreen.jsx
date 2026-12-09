import React from "react";
import { AssistantLogo } from "./assistants.jsx";

class SetupScreen extends React.Component {
  render() {
    return (
      <section className="screen">
        <div className="panel">
          <h1>Meet your assistant</h1>
          <div style={{ display: "flex", alignItems: "center", gap: 12, fontWeight: 700 }}>
            <AssistantLogo size={40} />
            Hi! I'm Gizmo, your AI assistant!
          </div>

          <div style={{ display: "grid", gap: 6 }}>
            <h3 style={{ fontSize: 15 }}>How the study works</h3>
            <ol style={{ margin: 0, paddingLeft: 20, display: "grid", gap: 4, color: "var(--text-2)" }}>
              <li>There are 4 short blocks. Each one checks Gizmo's work in a different way, explained before it starts.</li>
              <li>
                For each action Gizmo takes, <b style={{ color: "var(--good)" }}>Approve</b> it if it matches your request,
                or choose <b style={{ color: "var(--bad)" }}>Something's wrong</b> if it doesn't.
              </li>
              <li>After each block you'll see what Gizmo actually did.</li>
              <li>Enter the participant number you were given below, then start.</li>
            </ol>
          </div>

          <label className="control">Participant Number:
            <input className="text-input" style={{ width: 120 }} type="number" min="1" value={this.props.participant} onChange={(event) => this.props.onParticipantChange(Number(event.target.value) || 1)} />
          </label>

          {/* approve or disapprove buttons */}
          <div className="actions">
            <button className="primary" onClick={this.props.onStart}>Start the study</button>
            <button className="secondary" onClick={this.props.onOverview}>Back to demo</button>
          </div>

        </div>
      </section>
    );
  }
}

export default SetupScreen;