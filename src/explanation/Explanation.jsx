import React from "react";
import { AssistantLogo } from "../study/assistants.jsx";
import Playground from "./Playground.jsx";

class Explanation extends React.Component {
  render() {
    return (
      <main className="app" style={{ alignContent: "start", gap: 16, paddingTop: 44, fontSize: "90%" }}>
        <header style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <AssistantLogo size={40} />
          <div style={{ display: "grid", gap: 2 }}>
            <span className="muted">CSE 518 | Tanmay Singhal | 115123588</span>
            <h1 style={{ fontSize: 22 }}>How much should an agent ask?</h1>
            <span style={{ color: "var(--text-2)" }}>Gizmo, an AI assistant, acts for you and sometimes gets a detail wrong. Three common ways to check its work, then ours.</span>
          </div>
          <button className="primary" style={{ marginLeft: "auto", padding: "14px 28px", fontSize: 17, fontWeight: 800, borderRadius: 14, boxShadow: "0 4px 14px rgb(37 99 235 / 35%)" }} onClick={this.props.onStart}>
            Start the study →
          </button>
        </header>


        <section style={{ display: "grid", gap: 8 }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 12 }}>
            <div className="panel" style={{ gap: 6, padding: "10px 14px", alignContent: "start" }}>
              <h3 style={{ fontSize: 14 }}>Instant: acts first, undo later</h3>
              <p className="muted">It happens right away. Undo is open for a few seconds.</p>
              <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 10px", background: "var(--surface-3)", border: "1px solid var(--line)", borderRadius: 10 }}>
                <span className="good" style={{ flex: 1, fontSize: 12, fontWeight: 600 }}>✓ Sent $480 to Daniel</span>
                <span className="muted">4s</span>
                <span className="secondary" style={{ padding: "5px 10px", fontSize: 11 }}>Undo</span>
              </div>
            </div>

            <div className="panel" style={{ gap: 6, padding: "10px 14px", alignContent: "start" }}>
              <h3 style={{ fontSize: 14 }}>One-click: review, then approve</h3>
              <p className="muted">Nothing happens until you look it over and approve.</p>
              <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 10px", background: "var(--surface-3)", border: "1px solid var(--line)", borderRadius: 10 }}>
                <b style={{ flex: 1, fontSize: 12, whiteSpace: "nowrap" }}>$480 to Daniel</b>
                <span className="secondary" style={{ padding: "5px 10px", fontSize: 11 }}>Wrong</span>
                <span className="primary" style={{ padding: "5px 10px", fontSize: 11 }}>Approve</span>
              </div>
            </div>

            <div className="panel" style={{ gap: 6, padding: "10px 14px", alignContent: "start" }}>
              <h3 style={{ fontSize: 14 }}>Typed: retype the key detail</h3>
              <p className="muted">Approve unlocks once you retype it. Slows a rushed click.</p>
              <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 10px", background: "var(--surface-3)", border: "1px solid var(--line)", borderRadius: 10 }}>
                <span className="text-input" style={{ flex: 1, padding: "5px 8px", color: "var(--muted)", fontWeight: 500, fontSize: 12 }}>Type “$480”</span>
                <span className="primary" style={{ padding: "5px 10px", fontSize: 11 , opacity: 0.45 }}>Approve</span>
              </div>
            </div>
          </div>
        </section>

        <Playground />
      </main>
    );
  }
}

export default Explanation;
