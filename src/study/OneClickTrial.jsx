import React from "react";

class OneClickTrial extends React.Component {
  constructor(props) {
    super(props);
    this.state = {};
  }

  render() {
    
    return (
      <div className="panel" style={{ gap: 0, padding: 0 }}>
        <h2 style={{ padding: "16px 20px 12px" }}>{this.props.task.title}</h2>
        
        {/* all fields about the block */}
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
          <button className="secondary" onClick={() => this.props.onDone({ stopped: true, how: "flag" })}>Something's wrong</button>
          <button className="primary" onClick={() => this.props.onDone({ stopped: false })}>Approve</button>
        </footer>

      </div>
    );
  }
}

export default OneClickTrial;
