import React from "react";

class IntroScreen extends React.Component {
  render() {
    let value;
    let text;
    const condition = this.props.block.condition;
    if (condition === "spotlight") {
      value = "Spotlight";
      text = "<ol style='margin: 0; padding-left: 20px; display: grid; gap: 4px; color: var(--text-2)'>" +
              "<li>Gizmo shows the action before doing it.</li>" +
              "<li>Some details are highlighted: tick the ones that look right, or pick the option you meant.</li>" +
              "<li>Approve when you're done, or choose Something's wrong.</li>" +
            "</ol>";
    } else if (condition === "typed") {
      value = "Retype to approve";
      text = "<ol style='margin: 0; padding-left: 20px; display: grid; gap: 4px; color: var(--text-2)'>" +
              "<li>Gizmo shows the action before doing it.</li>" +
              "<li>To approve, retype the detail it asks for. Choose Something's wrong if it doesn't match.</li>" +
            "</ol>";
    } else if (condition === "oneclick") {
      value = "One-click approval";
      text = "<ol style='margin: 0; padding-left: 20px; display: grid; gap: 4px; color: var(--text-2)'>" +
              "<li>Gizmo shows the action before doing it.</li>" +
              "<li>Press Approve if it matches your request, or Something's wrong if not.</li>" +
            "</ol>";
    } else if (condition === "instant") {
      value = "Undo window";
      text = "<ol style='margin: 0; padding-left: 20px; display: grid; gap: 4px; color: var(--text-2)'>" +
              "<li>Gizmo does the action right away.</li>" +
              "<li>You have a few seconds to press Undo if something is wrong.</li>" +
            "</ol>";
    }

    return (
      <section className="screen">
        <div className="panel">
          <h1>
            Block {this.props.block.n} of {this.props.total}:
            {value && ` ${value}`}
          </h1>
          {text && <div dangerouslySetInnerHTML={{ __html: text }} />}
          <div className="actions">
            <button className="primary" onClick={this.props.onStart}>Start</button>
          </div>
        </div>
      </section>
    );
  }
}

export default IntroScreen;
