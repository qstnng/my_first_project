import React, { Component } from 'react';

// 3.1 Классовый счетчик
class Counter extends Component {
  constructor(props) {
    super(props);
    this.state = { count: props.initialValue || 0 };
  }
  render() {
    return (
      <div className="output">
        <div className="counter">{this.state.count}</div>
        <button onClick={() => this.setState({ count: this.state.count + 1 })}>+</button>
        <button onClick={() => this.setState({ count: this.state.count - 1 })}>-</button>
      </div>
    );
  }
}

// 3.2 Форма логина
class LoginForm extends Component {
  state = { email: '', password: '', error: '' };
  handleSubmit = (e) => {
    e.preventDefault();
    if (!this.state.email.includes('@')) {
      this.setState({ error: 'Некорректный email' });
      return;
    }
    this.setState({ error: 'Успешный вход!' });
  };
  render() {
    return (
      <form onSubmit={this.handleSubmit} className="output">
        <input type="email" placeholder="Email" value={this.state.email} onChange={e => this.setState({ email: e.target.value })} />
        <input type="password" placeholder="Пароль" value={this.state.password} onChange={e => this.setState({ password: e.target.value })} />
        <button type="submit">Войти</button>
        {this.state.error && <p style={{ color: 'red' }}>{this.state.error}</p>}
      </form>
    );
  }
}

// 3.3 Выбор цвета
class ColorPicker extends Component {
  state = { selectedColor: '' };
  render() {
    return (
      <div className="output">
        {this.props.colors.map(color => (
          <button key={color} style={{ backgroundColor: color, color: 'white' }} onClick={() => this.setState({ selectedColor: color })}>
            {color}
          </button>
        ))}
        <p>Выбранный цвет: <span style={{ color: this.state.selectedColor }}>{this.state.selectedColor || 'не выбран'}</span></p>
      </div>
    );
  }
}

// 4.1 Todo List
class TodoList extends Component {
  state = { tasks: [], input: '' };
  addTask = () => {
    if (this.state.input.trim()) {
      this.setState({ tasks: [...this.state.tasks, { text: this.state.input, done: false }], input: '' });
    }
  };
  toggleTask = (index) => {
    const newTasks = [...this.state.tasks];
    newTasks[index].done = !newTasks[index].done;
    this.setState({ tasks: newTasks });
  };
  removeTask = (index) => {
    this.setState({ tasks: this.state.tasks.filter((_, i) => i !== index) });
  };
  render() {
    return (
      <div className="output">
        <input value={this.state.input} onChange={e => this.setState({ input: e.target.value })} placeholder="Новая задача" />
        <button onClick={this.addTask}>Добавить</button>
        <ul>
          {this.state.tasks.map((task, i) => (
            <li key={i} style={{ textDecoration: task.done ? 'line-through' : 'none' }}>
              <span onClick={() => this.toggleTask(i)} style={{ cursor: 'pointer' }}>{task.text}</span>
              <button onClick={() => this.removeTask(i)} style={{ marginLeft: '10px', padding: '2px 5px' }}>x</button>
            </li>
          ))}
        </ul>
      </div>
    );
  }
}

// 4.2 Поиск
class SearchBox extends Component {
  state = { query: '' };
  render() {
    const filtered = this.props.items.filter(item => item.toLowerCase().includes(this.state.query.toLowerCase()));
    return (
      <div className="output">
        <input value={this.state.query} onChange={e => this.setState({ query: e.target.value })} placeholder="Поиск..." />
        <button onClick={() => this.setState({ query: '' })}>Очистить</button>
        <ul>{filtered.map((item, i) => <li key={i}>{item}</li>)}</ul>
      </div>
    );
  }
}

class StatefulComponents extends Component {
  render() {
    return (
      <section className="task-section">
        <h2>Компоненты с состоянием</h2>
        <div className="component-demo">
          <h3>Задание 3: Классовые компоненты</h3>
          <div id="stateful-output-1" className="output">
            <Counter initialValue={0} />
            <LoginForm />
            <ColorPicker colors={['#ff0000', '#00ff00', '#0000ff']} />
          </div>
        </div>
        <div className="component-demo">
          <h3>Задание 4: Обработка событий</h3>
          <div id="stateful-output-2" className="output">
            <TodoList />
            <SearchBox items={['React', 'JavaScript', 'HTML', 'CSS']} />
          </div>
        </div>
      </section>
    );
  }
}

export default StatefulComponents;