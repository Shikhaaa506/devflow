
const API_URL = "http://localhost:5000";

export type Issue = {
  id: number;
  title: string;
  status: "Todo" | "In Progress" | "Completed";
};

// Check backend connection
export async function checkBackend() {
  const response = await fetch(`${API_URL}/api/health`);

  if (!response.ok) {
    throw new Error("Backend connection failed");
  }

  return response.json();
}

// GET: Fetch all issues
export async function getIssues(): Promise<Issue[]> {
  const response = await fetch(`${API_URL}/api/issues`);

  if (!response.ok) {
    throw new Error("Failed to fetch issues");
  }

  return response.json();
}

// POST: Create issue
export async function createIssue(title: string): Promise<Issue> {
  const response = await fetch(`${API_URL}/api/issues`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title }),
  });

  if (!response.ok) {
    throw new Error("Failed to create issue");
  }

  return response.json();
}

// PATCH: Update issue status
export async function updateIssue(
  id: number,
  status: Issue["status"]
): Promise<Issue> {
  const response = await fetch(`${API_URL}/api/issues/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status }),
  });

  if (!response.ok) {
    throw new Error("Failed to update issue");
  }

  return response.json();
}

// DELETE: Remove issue
export async function deleteIssue(id: number): Promise<void> {
  const response = await fetch(`${API_URL}/api/issues/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Failed to delete issue");
  }
}
