
import express from "express";
import cors from "cors";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

type User = {
  id: number;
  name: string;
  email: string;
  password: string;
};

let users: User[] = [];

const JWT_SECRET = "devflow-secret-key-change-this";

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

// REGISTER API
app.post("/api/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Check required fields
    if (!name || !email || !password) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    // Check existing user
    const existingUser = users.find(
      (user) => user.email === email.toLowerCase().trim()
    );

    if (existingUser) {
      return res.status(409).json({
        message: "Email already registered",
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const newUser: User = {
      id: Date.now(),
      name: name.trim(),
      email: email.toLowerCase().trim(),
      password: hashedPassword,
    };

    users.push(newUser);

    // Generate token
    const token = jwt.sign(
      { id: newUser.id, email: newUser.email },
      JWT_SECRET,
      { expiresIn: "1d" }
    );

    return res.status(201).json({
      message: "Registration successful",
      token,
      user: {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
      },
    });
  } catch (error) {
    console.error("Registration error:", error);

    return res.status(500).json({
      message: "Registration failed",
    });
  }
});


// LOGIN API
app.post("/api/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required",
      });
    }

    const user = users.find(
      (item) => item.email === email.toLowerCase().trim()
    );

    if (!user) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    const isPasswordValid = await bcrypt.compare(
      password,
      user.password
    );

    if (!isPasswordValid) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email },
      JWT_SECRET,
      { expiresIn: "1d" }
    );

    return res.json({
      message: "Login successful",
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    console.error("Login error:", error);

    return res.status(500).json({
      message: "Login failed",
    });
  }
});
const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
