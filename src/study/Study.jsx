
import React from "react";
import { FEEDBACK_MS, TASKS_PER_BLOCK, VIGILANCE_START, LATIN_SQUARE, VIGILANCE_START_SPOTLIGHT, getFeedback, getChecks, getReading, isLapsing, isSevere, loadTaskSets, nextVigilance, riskScore, riskTier } from "./engine.js";
import SetupScreen from "./SetupScreen.jsx";
import IntroScreen from "./IntroScreen.jsx";
import TrialScreen from "./TrialScreen.jsx";
import FeedbackScreen from "./FeedbackScreen.jsx";
import DoneScreen from "./DoneScreen.jsx";


const CONDITIONS = ["instant", "oneclick", "typed", "spotlight"];

function buildBlocks(participant, taskSets) {
  var n = Math.max(1, participant) - 1;
  var blocks = [];
  for (var index = 0; index < 4; index++) {
    var setIndex = (index + Math.floor(n / 4)) % 4;
    var condition = CONDITIONS[LATIN_SQUARE[n % 4][index]];
    blocks.push({
      n: index + 1,
      condition: condition,
      set: "ABCD"[setIndex],
      tasks: taskSets[setIndex].slice(0, TASKS_PER_BLOCK),
    });
  }
  return blocks;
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
    this.vigilance = VIGILANCE_START;
    this.results = [];
    this.trials = [];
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
    if (event.key === "`") {
      this.setState({ overlay: !this.state.overlay });
    }
  }

  block() {
    return this.state.blocks[this.state.blockIndex];
  }

  startStudy() {
    if (!this.state.tasks) return;
    this.setState({ blocks: buildBlocks(this.state.participant, this.state.tasks) });
    this.setState({ screen: "intro" });
    this.setState({ blockIndex: 0 });
  }

  startBlock() {
    this.vigilance = VIGILANCE_START_SPOTLIGHT;
    this.results = [];
    this.startTrial(0);
  }

  startTrial(index) {
    const block = this.block();
    const task = block.tasks[index];
    const lapsing = isLapsing(this.vigilance);

    let plan = null;
    if (block.condition === "spotlight") {
      plan = getChecks(task, lapsing, isSevere(task.riskFactors));
    }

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
    const calculatedRisk = risk.score.toFixed(2);

    let plan = "";
    if (trial.plan) {
      plan = Object.values(trial.plan).join("|");
    }

    this.trials.push({
      participant: this.state.participant,
      block: block.n,
      condition: block.condition,
      set: block.set,
      position: trial.i + 1,
      task: task.id,
      tier: task.tier,
      calculatedRisk: calculatedRisk,
      isError: isError,
      vigilance: trial.vigilance.toFixed(2),
      lapsing: trial.lapsing,
      plan: plan,
      stopped: answer.stopped,
      field: answer.field || "",
      how: answer.how || "",
      ms: ms,
    });

    localStorage.setItem(`cse518-p${this.state.participant}`, JSON.stringify({ trials: this.trials }));

    this.results.push({ task: task, isError: isError, caught: caught, falseAlarm: falseAlarm, risk: calculatedRisk, tier: riskTier(risk.score) });

    this.vigilance = nextVigilance(this.vigilance, getReading(ms, isError && !answer.stopped));

    this.setState({ feedback: getFeedback(caught, falseAlarm, answer.how), screen: "feedback" });

    this.timer = setTimeout(() => {
      if (trial.i + 1 < block.tasks.length) {
        this.startTrial(trial.i + 1);
      } else {
        this.setState({ screen: "reveal" });
      }
    }, FEEDBACK_MS);
  }

  nextBlock() {
    if (this.state.blockIndex + 1 < this.state.blocks.length) {
      this.setState({ blockIndex: this.state.blockIndex + 1, screen: "intro" });
    } 
    else {
      this.setState({ screen: "done" });
    }
  }

  renderScreen() {
    if (this.state.screen === "intro") {
      return <IntroScreen block={this.block()} total={this.state.blocks.length} onStart={() => this.startBlock()} />;
    }
    else if (this.state.screen === "setup") {
      return (
        <SetupScreen
          participant={this.state.participant}
          onParticipantChange={(value) => this.setState({ participant: value })}
          onStart={() => this.startStudy()}
          onOverview={this.props.onOverview}
        />
      ); 
    } 
    else if (this.state.screen === "trial" || this.state.screen === "feedback") {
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
    } 
    else if (this.state.screen === "reveal"){
      return <FeedbackScreen results={this.results} overlay={this.state.overlay} onContinue={() => this.nextBlock()} />;
    } 
    else {
      return <DoneScreen participant={this.state.participant} trials={this.trials} />;
    }
  }

  render() {
    return (
      <div className="app">
        <header className="muted" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", minHeight: 30, fontWeight: 700 }}>
          {this.state.screen !== "setup" && <button className="link" onClick={() => this.props.onOverview()}>← Exit study</button>}
        </header>
        {this.renderScreen()}
      </div>
    );
  }
}

export default Study;