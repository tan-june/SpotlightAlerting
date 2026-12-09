import React from "react";
import { FEEDBACK_MS, TASKS_PER_BLOCK, VIGILANCE_START, VIGILANCE_START_SPOTLIGHT, getChecks, getReading, isLapsing, isSevere, loadTaskSets, nextVigilance, riskScore, riskTier } from "./engine.js";
import SetupScreen from "./SetupScreen.jsx";
import IntroScreen from "./IntroScreen.jsx";
import TrialScreen from "./TrialScreen.jsx";
import FeedbackScreen from "./FeedbackScreen.jsx";
import DoneScreen from "./DoneScreen.jsx";

const SQUARE = [
  [0, 1, 3, 2], 
  [1, 2, 0, 3], 
  [2, 3, 1, 0], 
  [3, 0, 2, 1]
];

const CONDITIONS = ["instant", "oneclick", "typed", "spotlight"];

function buildBlocks(participant, taskSets) {
  var n = Math.max(1, participant) - 1;
  var blocks = [];
  for (var index = 0; index < 4; index++) {
    var setNumber = index + Math.floor(n / 4);
    var setIndex = setNumber % 4;
    var conditionIndex = SQUARE[n % 4][index];
    var condition = CONDITIONS[conditionIndex];
    var setName = "ABCD"[setIndex];
    var allTasks = taskSets[setIndex];
    var tasks = allTasks.slice(0, TASKS_PER_BLOCK);
    var block = { n: index + 1, condition: condition, set: setName, tasks: tasks };
    blocks.push(block);
  }
  return blocks;
}

function getFeedback(caught, falseAlarm, how) {
  if (caught && how === "lineup"){
    return ["good", "Your pick didn't match, so it was stopped and fixed."];
  }
  else if (caught) {
    return ["good", "Stopped. Gizmo fixed it."];
  }
  else if (falseAlarm) {
    return ["neutral", "That one was correct, so it went ahead."];
  }
  return ["good", "Done."];
}

class Study extends React.Component {
  constructor(props) {
    super(props);
    this.state = {};
    this.state.tasks = null;
    this.state.screen = "setup";
    this.state.participant = 1;
    this.state.blocks = [];
    this.state.blockIndex = 0;
    this.state.trial = null;
    this.state.feedback = ["good", ""];
    this.vigilance = VIGILANCE_START; // 0–1, from how long the person spends reading each action
    this.results = []; // this block's results, for the reveal screen
    this.trials = []; // every CSV row
    this.timer = null;
    this.toggleOverlay = this.toggleOverlay.bind(this);
  }

  componentDidMount() {
    loadTaskSets().then((tasks) => this.setState({ tasks: tasks }));
    window.addEventListener("keydown", this.toggleOverlay);
  }

  componentWillUnmount() {
    clearTimeout(this.timer);
    window.removeEventListener("keydown", this.toggleOverlay);
  }

  toggleOverlay(event) {
    if (event.key === "`") this.setState({ overlay: !this.state.overlay });
  }

  block() {
    return this.state.blocks[this.state.blockIndex];
  }

  startStudy() {
    if (!this.state.tasks) return;
    this.setState({ blocks: buildBlocks(this.state.participant, this.state.tasks), blockIndex: 0, screen: "intro" });
  }

  startBlock() {
    if (this.block().condition === "spotlight") this.vigilance = VIGILANCE_START_SPOTLIGHT;
    else this.vigilance = VIGILANCE_START;
    this.results = [];
    this.startTrial(0);
  }

  startTrial(index) {
    const task = this.block().tasks[index];
    const lapsing = isLapsing(this.vigilance);

    let plan = null;
    if (this.block().condition === "spotlight") plan = getChecks(task, lapsing, isSevere(task.riskFactors));

    this.setState({ screen: "trial", trial: { i: index, task: task, plan: plan, lapsing: lapsing, vigilance: this.vigilance, t0: performance.now() } });
  }

  finish(answer) {
    const block = this.block();
    const trial = this.state.trial;
    const task = trial.task;

    const ms = Math.round(performance.now() - trial.t0);
    const isError = Boolean(task.error);
    const caught = answer.stopped && isError;
    const falseAlarm = answer.stopped && !isError;
    const risk = riskScore(task.riskFactors, trial.vigilance);

    let plan = "";
    if (trial.plan) plan = Object.values(trial.plan).join("|");

    this.trials.push({
      participant: this.state.participant,
      block: block.n,
      condition: block.condition,
      set: block.set,
      position: trial.i + 1,
      task: task.id,
      tier: task.tier,
      baseRisk: task.riskFactors.baseRisk,
      reversibility: task.riskFactors.reversibility,
      impact: task.riskFactors.impact,
      sensitivity: task.riskFactors.sensitivity,
      attentionFactor: risk.points.attention.toFixed(2),
      calculatedRisk: risk.score.toFixed(2),
      isError: isError,
      vigilance: trial.vigilance.toFixed(2),
      lapsing: trial.lapsing,
      plan: plan,
      stopped: answer.stopped,
      field: answer.field || "",
      how: answer.how || "",
      caught: caught,
      falseAlarm: falseAlarm,
      ms: ms,
      time: new Date().toISOString(),
    });
    localStorage.setItem(`cse518-p${this.state.participant}`, JSON.stringify({ trials: this.trials }));

    this.results.push({ task: task, isError: isError, caught: caught, falseAlarm: falseAlarm, risk: risk.score.toFixed(2), tier: riskTier(risk.score) });

    this.vigilance = nextVigilance(this.vigilance, getReading(ms, isError && !answer.stopped));

    this.setState({ feedback: getFeedback(caught, falseAlarm, answer.how), screen: "feedback" });
    this.timer = setTimeout(() => {
      if (trial.i + 1 < block.tasks.length) this.startTrial(trial.i + 1);
      else this.setState({ screen: "reveal" });
    }, FEEDBACK_MS);
  }

  // Inline confirmation instead of window.confirm(), which the Browser pane suppresses.
  exitStudy() {
    this.setState({ exitAsk: true });
  }

  nextBlock() {
    if (this.state.blockIndex + 1 < this.state.blocks.length) this.setState({ blockIndex: this.state.blockIndex + 1, screen: "intro" });
    else this.setState({ screen: "done" });
  }

  renderScreen() {
    switch (this.state.screen) {
      case "setup":
        return (
          <SetupScreen
            participant={this.state.participant}
            onParticipantChange={(value) => this.setState({ participant: value })}
            onStart={() => this.startStudy()}
            onOverview={this.props.onOverview}
          />
        );
      case "intro":
        return <IntroScreen block={this.block()} total={this.state.blocks.length} onStart={() => this.startBlock()} />;
      case "trial":
      case "feedback":
        return (
          <TrialScreen
            block={this.block()}
            trial={this.state.trial}
            screen={this.state.screen}
            feedback={this.state.feedback}
            overlay={this.state.overlay}
            vigilance={this.vigilance}
            onDone={(answer) => this.finish(answer)}
          />
        );
      case "reveal":
        return <FeedbackScreen results={this.results} overlay={this.state.overlay} onContinue={() => this.nextBlock()} />;
      default:
        return <DoneScreen participant={this.state.participant} trials={this.trials} />;
    }
  }

  render() {
    let meta = "";
    if (this.state.screen === "intro" || this.state.screen === "reveal") {
      meta = `Block ${this.block().n} of ${this.state.blocks.length}`;
    } else if (this.state.screen === "trial" || this.state.screen === "feedback") {
      meta = `Block ${this.block().n} of ${this.state.blocks.length} · Task ${this.state.trial.i + 1} of ${this.block().tasks.length}`;
    }

    return (
      <div className="app">
        <header className="muted" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", minHeight: 30, fontWeight: 700 }}>
          {this.state.screen !== "setup" && <button className="link" onClick={() => this.props.onOverview()}>← Exit study</button>}
      
          <span style={{ marginLeft: "auto" }}>{meta}</span>
        </header>
        {this.renderScreen()}
      </div>
    );
  }
}

export default Study;