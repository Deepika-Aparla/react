import React from "react";
export class Counter extends React.Component{
    constructor(props) {
    super(props);
    this.state = {
      seconds: 0,
      isRunning: false
    };
    this.timer = null;
  }

  startTimer = () => {
    if (!this.state.isRunning) {
      this.setState({ isRunning: true });
      this.timer = setInterval(() => {
        this.setState((prevState) => ({
          seconds: prevState.seconds + 1
        }));
      }, 1000);
    }
  };

  stopTimer = () => {
    clearInterval(this.timer);
    this.setState({ isRunning: false });
  };

  resetTimer = () => {
    clearInterval(this.timer);
    this.setState({
      seconds: 0,
      isRunning: false
    });
  };

  formatTime = () => {
    const { seconds } = this.state;
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    return (
      String(hrs).padStart(2, "0") + ":" +
      String(mins).padStart(2, "0") + ":" +
      String(secs).padStart(2, "0")
    );
  };

  componentWillUnmount() {
    clearInterval(this.timer);
  }

    render(){
        return(
        <div style={{ textAlign: "center", marginTop: "50px" }}>
        <h1>Stopwatch</h1>
        <h2>{this.formatTime()}</h2>
        <button onClick={this.startTimer}>Start</button>
        <button onClick={this.stopTimer}>Stop</button>
        <button onClick={this.resetTimer}>Reset</button>
        </div>
        )
    }
}