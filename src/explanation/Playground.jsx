import React from "react";
import { LAPSING_AT, VIGILANCE_START, getChecks, getReading, isLapsing, isSevere, loadTaskSets, nextVigilance, riskScore, riskTier } from "../study/engine.js";
import { AssistantLogo } from "../study/assistants.jsx";
import SpotlightTrial from "../study/SpotlightTrial.jsx";

const TIER_COLORS = {
  Routine: { color: "var(--accent-mint)", background: "var(--good-bg)" },
  Elevated: { color: "var(--accent-gold)", background: "rgb(255 200 87 / 14%)" },
  High: { color: "var(--primary)", background: "rgb(255 107 53 / 16%)" },
};

const FIELDS = [
  ["Risk score", `1 to 10, built from the fields below. Routine (3 or less), Elevated (over 3 up to 6) or High (over 6). The higher the tier, the more Gizmo asks you to check.`],
  ["Base risk", `How much harm the action could do by itself. 1 = trivial (rename a file), 10 = serious (send a large payment). Worth 25% of the score.`],
  ["Reversibility", `Can it be taken back? Easy = undo or cancel (move a meeting). Hard = permanent (money sent, file deleted). Worth 15%.`],
  ["Impact scope", `Who is affected if it goes wrong: only you, your team, or the whole organization. Worth 15%.`],
  ["Sensitivity", `How private the data is. Public = anyone could see it. Internal = your group only. Confidential = money, grades, health or passwords. Worth 15%.`],
  ["Vigilance", `How closely you are paying attention, from 0 to 1. Taking 4 seconds or more on a task raises it, rushing lowers it, and letting a mistake through always lowers it. Low vigilance adds up to 30% of the score.`],
  ["Lapsing", `At vigilance 0.55 or below you count as lapsing and checks switch on. Routine: the details you named get a “Looks right” box. Elevated: every detail does. High: you must also pick the right name or amount from a short list.`],
  ["Near maximum risk", `If the action's risk score is 7.5 or higher, you get one pick-from-a-list check on its first named detail that has a list of options, even when you are paying attention.`],
];

class Playground extends React.Component {
  constructor(props) {
    super(props);
    this.state = {};
    this.state.tasks = null;
    this.state.index = 0;
    this.state.vigilance = VIGILANCE_START;
    this.state.change = 0;
    this.state.guide = 0;
    this.t0 = performance.now();
  }

  componentDidMount() {
    loadTaskSets().then((sets) => {
      const tasks = [];
      const length = Math.max(...sets.map((set) => set.length));

      for (let i = 0; i < length; i++) {
        for (const set of sets) {
          if (i < set.length) tasks.push(set[i]);
        }
      }
      this.setState({ tasks });
      this.t0 = performance.now();
    });
  }

  finish(answer) {
    const task = this.state.tasks[this.state.index];
    const ms = Math.round(performance.now() - this.t0);
    const before = this.state.vigilance;
    const reading = getReading(ms, task.error && !answer.stopped);
    const after = nextVigilance(before, reading);

    this.setState({
      index: this.state.index + 1,
      vigilance: after,
      change: after - before,
    });
    this.t0 = performance.now();
  }

  render() {
    if (!this.state.tasks) return <p className="muted">Loading tasks…</p>;

    const task = this.state.tasks[this.state.index];
    const lapsing = isLapsing(this.state.vigilance);
    const severe = isSevere(task.riskFactors);
    const score = riskScore(task.riskFactors, this.state.vigilance).score;
    const tier = riskTier(score);
    const plan = getChecks(task, lapsing, severe);
    const guide = FIELDS[this.state.guide];

    const delta = this.state.change;
    let change = delta.toFixed(2);

    return (
      <div style={{ display: "grid", gap: 10 }}>
        <div style={{ display: "grid", gap: 2 }}>
          <h2 style={{ fontSize: 17 }}>Our approach: spotlight alerting</h2>
          <span className="muted">Try it below. Read carefully and vigilance rises; rush, or let a mistake through, and it drops.</span>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "230px minmax(0, 1fr) 250px", gap: 14, alignItems: "start" }}>
          {/* field guide */}
          <aside className="panel" style={{ gap: 12, padding: 16 }}>
            <h3 style={{ fontSize: 13 }}>Field guide</h3>
            <div style={{ padding: "12px 14px", background: "var(--soft)", borderRadius: 12 }}>
              <b style={{ fontSize: 16, color: "var(--primary)" }}>{guide[0]}</b>
              <p style={{ fontSize: 13, lineHeight: 1.55, color: "var(--text-2)" }}>{guide[1]}</p>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <button className="secondary" style={{ padding: "4px 12px" }} onClick={() => this.setState({ guide: (this.state.guide - 1 + FIELDS.length) % FIELDS.length })}>‹</button>
              <span className="muted" style={{ flex: 1, textAlign: "center" }}>{this.state.guide + 1} / {FIELDS.length}</span>
              <button className="secondary" style={{ padding: "4px 12px" }} onClick={() => this.setState({ guide: (this.state.guide + 1) % FIELDS.length })}>›</button>
            </div>
          </aside>

          {/* study panel */}
          <div style={{ display: "grid", gap: 10 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 14px", background: "var(--soft)", border: "1px solid #bfdbfe", borderRadius: 12 }}>
              <AssistantLogo size={26} />
              <p style={{ fontSize: 14, fontWeight: 600 }}>You asked Gizmo: “{task.request}”</p>
            </div>
            <SpotlightTrial key={this.state.index} task={task} plan={plan} onDone={(answer) => this.finish(answer)} />
          </div>

          {/* vigilance and risk score */}
          <div className="panel" style={{ gap: 0, padding: 0 }}>
            <div style={{ display: "grid", gap: 8, padding: "12px 14px" }}>
              <span style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span className="muted">Vigilance</span>
              </span>
              <span style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
                <b style={{ fontSize: 28 }}>{this.state.vigilance.toFixed(2)}</b>
                <b>{change}</b>
              </span>
              <div title={`Checks switch on at ${LAPSING_AT} and below (black line)`} style={{ position: "relative", height: 8, background: "var(--surface-2)", borderRadius: 99 }}>
                <div style={{ width: `${this.state.vigilance * 100}%`, height: "100%", background: "var(--text-2)", borderRadius: 99 }} />
                <div style={{ position: "absolute", left: `${LAPSING_AT * 100}%`, top: -4, bottom: -4, borderLeft: "2px solid var(--text)" }} />
              </div>
            </div>

            <div style={{ padding: "12px 14px", borderTop: "1px solid var(--line)" }}>
              <span style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span className="muted">Risk score</span>
                <span style={{ padding: "3px 10px", borderRadius: 99, fontSize: 13, fontWeight: 800, ...TIER_COLORS[tier] }}>{tier} · {score.toFixed(1)}</span>
              </span>
            </div>
          </div>
          
        </div>
      </div>
    );
  }
}

export default Playground;