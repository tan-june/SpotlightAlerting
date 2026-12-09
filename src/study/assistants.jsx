import React from "react";

export class AssistantLogo extends React.Component {
  render() {
    let size = 100;
    if (this.props.size) size = this.props.size;

    return (
      <svg className="assistant-logo" style={{ flex: "none" }} width={size} height={size * 1.4} viewBox="0 0 64 90" role="img" aria-label="Gizmo, the assistant">
        <line x1="32" y1="13" x2="32" y2="24" stroke="var(--text)" strokeWidth="2.5" />
        <circle cx="32" cy="10" r="4" fill="#ef4444" stroke="var(--text)" strokeWidth="2" />
        <rect x="5" y="40" width="6" height="14" rx="2" fill="#94a3b8" stroke="var(--text)" strokeWidth="2" />
        <rect x="53" y="40" width="6" height="14" rx="2" fill="#94a3b8" stroke="var(--text)" strokeWidth="2" />
        <rect x="10" y="24" width="44" height="46" rx="11" fill="#93c5fd" stroke="var(--text)" strokeWidth="2.5" />
        <circle cx="25" cy="43" r="5" fill="#fff" stroke="var(--text)" strokeWidth="1.6" />
        <circle cx="39" cy="43" r="5" fill="#fff" stroke="var(--text)" strokeWidth="1.6" />
        <circle cx="26.4" cy="44" r="2.2" fill="var(--text)" />
        <circle cx="40.4" cy="44" r="2.2" fill="var(--text)" />
        <path d="M25 52 q7 5.5 14 0" fill="none" stroke="var(--text)" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }
}