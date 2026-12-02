import React, { Component } from 'react';

// 5.1 Таймер
class Timer extends Component {
  state = { seconds: 0, isRunning: false };
  componentDidMount() { this.start(); }
  componentWillUnmount() { clearInterval(this.interval); }
  start = () => {
    if (this.state.isRunning) return;
    this.setState({ isRunning: true });
    this.interval = setInterval(() => this.setState(prev => ({ seconds: prev.seconds + 1 })), 1000);
  };
  stop = () => {
    clearInterval(this.interval);
    this.setState({ isRunning: false });
  };
  reset = () => {
    this.stop();
    this.setState({ seconds: 0 });
  };
  render() {
    return (
      <div className="output">
        <div className="counter">{this.state.seconds} сек.</div>
        <button onClick={this.start}>Старт</button>
        <button onClick={this.stop}>Стоп</button>
        <button onClick={this.reset}>Сброс</button>
      </div>
    );
  }
}

// 5.2 Размер окна
class WindowSizeTracker extends Component {
  state = { width: window.innerWidth, height: window.innerHeight };
  handleResize = () => this.setState({ width: window.innerWidth, height: window.innerHeight });
  componentDidMount() { window.addEventListener('resize', this.handleResize); }
  componentWillUnmount() { window.removeEventListener('resize', this.handleResize); }
  render() {
    return <div className="output">Окно: {this.state.width}x{this.state.height}</div>;
  }
}

// 5.3 Загрузка данных
class DataFetcher extends Component {
  state = { data: [], loading: true };
  componentDidMount() { this.fetchData(); }
  componentDidUpdate(prevProps) {
    if (prevProps.url !== this.props.url) this.fetchData();
  }
  fetchData = async () => {
    this.setState({ loading: true });
    try {
      const res = await fetch(this.props.url);
      const data = await res.json();
      this.setState({ data: data.slice(0, 3), loading: false });
    } catch (e) {
      this.setState({ loading: false });
    }
  };
  render() {
    return (
      <div className="output">
        {this.state.loading ? 'Загрузка...' : (
          <ul>{this.state.data.map(item => <li key={item.id}>{item.name}</li>)}</ul>
        )}
      </div>
    );
  }
}

class LifecycleComponents extends Component {
  render() {
    return (
      <section className="task-section">
        <h2>Жизненный цикл компонентов</h2>
        <div className="component-demo">
          <h3>Задание 5: Методы жизненного цикла</h3>
          <div id="lifecycle-output" className="output">
            <Timer />
            <WindowSizeTracker />
            <DataFetcher url="https://jsonplaceholder.typicode.com/users" />
          </div>
        </div>
      </section>
    );
  }
}

export default LifecycleComponents;