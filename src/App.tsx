import { useEffect, useState, type Dispatch, type SetStateAction } from "react";
import { BrowserRouter, Link, Route, Routes, Navigate } from "react-router-dom";
import "./App.css";
import {
  checkBackend,
  getIssues,
  createIssue,
  updateIssue,
  deleteIssue,
  type Issue,
} from "./services/api";
type StatCardProps = {
  number: number;
  title: string;
};




import Register from "./pages/Register";
import Login from "./pages/Login";
function StatCard({ number, title }: StatCardProps) {
  return (
    <div className="stat-card">
      <h2>{number}</h2>
      <p>{title}</p>
    </div>
  );
}

function Dashboard({ issues }: { issues: Issue[] }) {
  const [starred, setStarred] = useState(false);

  useEffect(() => {
    console.log("Dashboard loaded");

    return () => {
      console.log("Dashboard cleanup");
    };
  }, []);  

  function handleStar() {
    setStarred(!starred);
  }

  return (
    <main>
      <section>
        <h2>Dashboard</h2>
        <p className="subtitle">
          Welcome back! Here's what's happening with your projects.
        </p>
      </section>

      <section className="stats">
        <StatCard number={3} title="Projects" />
        <StatCard number={12} title="Open Issues" />
        <StatCard number={5} title="Team Members" />
      </section>

      <section className="project-card">
        <div>
          <p className="small-text">PROJECT</p>
          <h2>Brain Battle</h2>
          <p>React + TypeScript game project</p>
        </div>

        <button onClick={handleStar}>
          {starred ? "★ Starred" : "☆ Star"}
        </button>
      </section>

      <section className="issues-section">
        <div className="section-header">
          <div>
            <h2>Recent Issues</h2>
            <p className="subtitle">
              Track the latest tasks in your projects.
            </p>
          </div>

          <button className="add-button">+ New Issue</button>
        </div>

        <div className="issues-list">
          {issues.map((issue) => (
            <div className="issue-card" key={issue.id}>
              <div>
                <span className="issue-number">#{issue.id}</span>
                <h3>{issue.title}</h3>
              </div>

              <span
                className={`status ${issue.status
                  .toLowerCase()
                  .replace(" ", "-")}`}
              >
                {issue.status}
              </span>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

function Projects() {
  const [projects, setProjects] = useState([
    "DevFlow",
    "Portfolio Website",
  ]);

  const [projectName, setProjectName] = useState("");

  function handleAddProject() {
    if (projectName.trim() === "") {
      return;
    }

    setProjects([...projects, projectName]);
    setProjectName("");
  }

  return (
    <main>
      <section className="page-card">
        <h2>Projects</h2>

        <p className="subtitle">
          Manage your development projects.
        </p>

        <div className="issue-form">
          <input
            type="text"
            value={projectName}
            onChange={(e) => setProjectName(e.target.value)}
            placeholder="Enter project name..."
          />

          <button onClick={handleAddProject}>
            Add Project
          </button>
        </div>

        <div className="simple-list">
          {projects.map((project, index) => (
            <div className="project-item" key={index}>
              <h3>{project}</h3>
              <p>Active development project</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

function Issues({
  issues,
  setIssues,
}: {
  issues: Issue[];
  setIssues: Dispatch<SetStateAction<Issue[]>>;
}) {
  const [title, setTitle] = useState("");

  async function handleAddIssue() {
  if (title.trim() === "") {
    return;
  }

  try {
    const newIssue = await createIssue(title.trim());

    setIssues([...issues, newIssue]);
    setTitle("");
  } catch (error) {
    console.error("Failed to add issue:", error);
    alert("Could not add issue. Please try again.");
  }
}

  async function handleStatusChange(
  id: number,
  newStatus: Issue["status"]
) {
  try {
    const updatedIssue = await updateIssue(id, newStatus);

    setIssues(
      issues.map((issue) =>
        issue.id === id ? updatedIssue : issue
      )
    );
  } catch (error) {
    console.error("Failed to update issue:", error);
    alert("Could not update issue. Please try again.");
  }
}

async function handleDeleteIssue(id: number) {
  try {
    await deleteIssue(id);

    setIssues(
      issues.filter((issue) => issue.id !== id)
    );
  } catch (error) {
    console.error("Failed to delete issue:", error);
    alert("Could not delete issue. Please try again.");
  }
}
  return (
    <main>
      <section className="page-card">
        <h2>Issues</h2>

        <p className="subtitle">
          Track and manage development tasks.
        </p>

        <div className="issue-form">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter a new issue..."
          />

          <button onClick={handleAddIssue}>
            Add Issue
          </button>
        </div>

        <div className="simple-list">
          {issues.map((issue) => (
            <div
              className="issue-card"
              key={issue.id}
            >
              <div>
                <span className="issue-number">
                  #{issue.id}
                </span>

                <h3>{issue.title}</h3>
              </div>

              <select
                value={issue.status}
                onChange={(e) =>
                  handleStatusChange(
                    issue.id,
                    e.target.value as Issue["status"]
                  )
                }
              >
                <option value="Todo">Todo</option>

                <option value="In Progress">
                  In Progress
                </option>

                <option value="Completed">
                  Completed
                </option>
              </select>

              <button onClick={() => handleDeleteIssue(issue.id)}>
  Delete
</button>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}


function Team() {
  const members = [
    "Shikha",
    "Aman",
    "Priya",
    "Rahul",
  ];

  return (
    <main>
      <section className="page-card">
        <h2>Team</h2>
        <p className="subtitle">People working on your projects.</p>

        <div className="team-list">
          {members.map((member) => (
            <div className="team-member" key={member}>
              <div className="avatar">
                {member.charAt(0)}
              </div>

              <div>
                <h3>{member}</h3>
                <p>Developer</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const token = localStorage.getItem("token");

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
}

function App() {
  const [issues, setIssues] = useState<Issue[]>([]);
  const [backendStatus, setBackendStatus] = useState("Connecting...");

  // Check backend connection
  useEffect(() => {
    checkBackend()
      .then((data) => {
        setBackendStatus(data.message);
      })
      .catch(() => {
        setBackendStatus("Backend disconnected");
      });
  }, []);

  // Fetch issues from backend
  useEffect(() => {
    getIssues()
      .then((data) => {
        setIssues(data);
      })
      .catch((error) => {
        console.error("Failed to load issues:", error);
      });
  }, []);

  return (
    <BrowserRouter>
      <div className="app">
        <header className="header">
  <div>
    <h1>DevFlow</h1>
    <p>Developer Productivity Platform</p>
    <small>Backend: {backendStatus}</small>
  </div>

  <div className="profile-button">SM</div>

  <button onClick={handleLogout}>
    Logout
  </button>
</header>

        <nav className="navbar">
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/projects">Projects</Link>
          <Link to="/issues">Issues</Link>
          <Link to="/team">Team</Link>
        </nav>

        <Routes>
          <Route path="/" element={<Dashboard issues={issues} />} />
          <Route
  path="/dashboard"
  element={
    <ProtectedRoute>
      <Dashboard issues={issues} />
    </ProtectedRoute>
  }
/>
          <Route
  path="/projects"
  element={
    <ProtectedRoute>
      <Projects />
    </ProtectedRoute>
  }
/>
          <Route
  path="/issues"
  element={
    <ProtectedRoute>
      <Issues
        issues={issues}
        setIssues={setIssues}
      />
    </ProtectedRoute>
  }
/>
          <Route
  path="/team"
  element={
    <ProtectedRoute>
      <Team />
    </ProtectedRoute>
  }
/>
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}



export default App;
