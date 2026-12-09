import React from "react";
import { AssistantLogo } from "./assistants.jsx";

function createCSV(rows) {
  if (rows.length === 0) {
    return "";
  }

  const columns = Object.keys(rows[0]);
  let csv = "";
  for (let c = 0; c < columns.length; c++) {
    if (c > 0) csv += ",";
    csv += columns[c];
  }

  for (let r = 0; r < rows.length; r++) {
    csv += "\n";
    for (let c = 0; c < columns.length; c++) {
      if (c > 0) csv += ",";
      csv += rows[r][columns[c]];
    }
  }
  return csv;
}

class DoneScreen extends React.Component {
  componentDidMount() {
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([createCSV(this.props.trials)], { type: "text/csv" }));
    link.download = `Participant_${this.props.participant}.csv`;
    link.click();
  }

  render() {
    return (
      <section className="screen">
        <div className="panel">
          <h1>Session complete</h1>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <AssistantLogo />
            <div style={{ display: "grid", gap: 6, padding: "12px 14px", background: "var(--soft)", border: "1px solid var(--line)", borderRadius: 12, color: "var(--text-2)" }}>
              <p><b>Thank you for participating!</b> You kept a close eye on me, and that's exactly what this study needed.</p>
            </div>
          </div>
        </div>
      </section>
    );
  }
}

export default DoneScreen;
