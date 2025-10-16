import React, { useState } from 'react';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'projects':
        return <Projects />;
      case 'users':
        return <Users />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="app">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="main-content">
        {renderContent()}
      </main>
    </div>
  );
}

function Sidebar({ activeTab, setActiveTab }) {
  return (
    <aside className="sidebar">
      <h2>Academic Collab</h2>
      <nav>
        <ul>
          <li className={activeTab === 'dashboard' ? 'active' : ''} onClick={() => setActiveTab('dashboard')}>Dashboard</li>
          <li className={activeTab === 'projects' ? 'active' : ''} onClick={() => setActiveTab('projects')}>Projects</li>
          <li className={activeTab === 'users' ? 'active' : ''} onClick={() => setActiveTab('users')}>Users</li>
        </ul>
      </nav>
    </aside>
  );
}

function Dashboard() {
  return (
    <div>
      <h1>Dashboard</h1>
      <div className="cards">
        <div className="card">
          <h3>Total Projects</h3>
          <p>12</p>
        </div>
        <div className="card">
          <h3>Active Users</h3>
          <p>45</p>
        </div>
        <div className="card">
          <h3>Pending Tasks</h3>
          <p>8</p>
        </div>
      </div>
    </div>
  );
}

function Projects() {
  const projects = [
    { id: 1, name: 'Research Paper on AI', status: 'In Progress' },
    { id: 2, name: 'Group Study Session', status: 'Completed' },
    { id: 3, name: 'Thesis Collaboration', status: 'Planning' },
  ];

  return (
    <div>
      <h1>Projects</h1>
      <ul className="project-list">
        {projects.map(project => (
          <li key={project.id}>
            <h3>{project.name}</h3>
            <p>Status: {project.status}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Users() {
  const users = [
    { id: 1, name: 'Alice Johnson', role: 'Professor' },
    { id: 2, name: 'Bob Smith', role: 'Student' },
    { id: 3, name: 'Charlie Brown', role: 'Researcher' },
  ];

  return (
    <div>
      <h1>Users</h1>
      <ul className="user-list">
        {users.map(user => (
          <li key={user.id}>
            <h3>{user.name}</h3>
            <p>Role: {user.role}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
