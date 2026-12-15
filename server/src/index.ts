
import express from "express";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());

type Issue = {
  id: number;
  title: string;
  status: "Todo" | "In Progress" | "Completed";
};

// Temporary storage (no database)
let issues: Issue[] = [
  { id: 1, title: "Fix login bug", status: "Todo" },
  { id: 2, title: "Add search feature", status: "In Progress" },
  { id: 3, title: "Update dashboard", status: "Completed" },
];

// Test API
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "DevFlow API is working!",
  });
});

// Get all issues
app.get("/api/issues", (req, res) => {
  res.json(issues);
});

// Add an issue
app.post("/api/issues", (req, res) => {
  const { title } = req.body;

  if (!title || typeof title !== "string" || !title.trim()) {
    return res.status(400).json({
      message: "Issue title is required",
    });
  }

  const newIssue: Issue = {
    id: Date.now(),
    title: title.trim(),
    status: "Todo",
  };

  issues.push(newIssue);

  res.status(201).json(newIssue);
});

// Update issue status
app.patch("/api/issues/:id", (req, res) => {
  const id = Number(req.params.id);
  const { status } = req.body;

  const issue = issues.find((item) => item.id === id);

  if (!issue) {
    return res.status(404).json({ message: "Issue not found" });
  }

  if (!["Todo", "In Progress", "Completed"].includes(status)) {
    return res.status(400).json({ message: "Invalid status" });
  }

  issue.status = status;
  res.json(issue);
});

// Delete issue
app.delete("/api/issues/:id", (req, res) => {
  const id = Number(req.params.id);

  const exists = issues.some((item) => item.id === id);

  if (!exists) {
    return res.status(404).json({ message: "Issue not found" });
  }

  issues = issues.filter((item) => item.id !== id);

  res.json({ message: "Issue deleted successfully" });
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
