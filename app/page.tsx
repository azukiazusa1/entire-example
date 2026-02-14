"use client";

import { useState, useEffect } from "react";
import { Task } from "./types/Task";
import { TaskCard } from "./components/TaskCard";

export default function TaskManager() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTask, setNewTask] = useState("");
  const [newDescription, setNewDescription] = useState("");
  const [validationError, setValidationError] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editText, setEditText] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [editValidationError, setEditValidationError] = useState("");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  // Load tasks from localStorage
  useEffect(() => {
    const stored = localStorage.getItem("tasks");
    if (stored) {
      setTasks(JSON.parse(stored));
    }
    setMounted(true);
  }, []);

  // Save tasks to localStorage
  useEffect(() => {
    if (mounted) {
      localStorage.setItem("tasks", JSON.stringify(tasks));
    }
  }, [tasks, mounted]);

  const addTask = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!newTask.trim()) {
      setValidationError("Enter a task title.");
      return;
    }

    if (newTask.trim().length > 20) {
      setValidationError("Title must be 20 characters or less.");
      return;
    }

    const task: Task = {
      id: Date.now().toString(),
      text: newTask.trim(),
      description: newDescription.trim() || undefined,
      completed: false,
      createdAt: Date.now(),
    };

    setTasks([task, ...tasks]);
    setNewTask("");
    setNewDescription("");
    setValidationError("");
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const toggleComplete = (id: string) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );
  };

  const startEdit = (task: Task) => {
    setEditingId(task.id);
    setEditText(task.text);
    setEditDescription(task.description || "");
  };

  const saveEdit = () => {
    if (!editText.trim()) {
      setEditValidationError("タスクのタイトルを入力してください");
      return;
    }

    if (editText.trim().length > 20) {
      setEditValidationError("タイトルは20文字以内で入力してください");
      return;
    }

    setTasks(
      tasks.map((task) =>
        task.id === editingId
          ? {
              ...task,
              text: editText.trim(),
              description: editDescription.trim() || undefined,
            }
          : task,
      ),
    );
    setEditingId(null);
    setEditText("");
    setEditDescription("");
    setEditValidationError("");
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditText("");
    setEditDescription("");
    setEditValidationError("");
  };

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const activeTasks = tasks.filter((t) => !t.completed);
  const completedTasks = tasks.filter((t) => t.completed);

  return (
    <div style={styles.container}>
      {/* Decorative background elements */}
      <div style={styles.bgCircle1} />
      <div style={styles.bgCircle2} />

      <div style={styles.content}>
        {/* Header */}
        <header
          style={{
            ...styles.header,
            animation: "fadeInUp 0.8s ease-out",
          }}
        >
          <h1 style={styles.title}>Daily</h1>
          <h2 style={styles.subtitle}>Intentions</h2>
          <div style={styles.divider} />
          <p style={styles.tagline}>
            {activeTasks.length} {activeTasks.length === 1 ? "task" : "tasks"}{" "}
            awaiting your attention
          </p>
        </header>

        {/* Add Task Form */}
        <form
          onSubmit={addTask}
          style={{
            ...styles.form,
            animation: "fadeInUp 0.8s ease-out 0.1s backwards",
          }}
        >
          <div style={styles.formInputs}>
            <div style={styles.inputWrapper}>
              <div style={styles.inputWithCounter}>
                <input
                  type="text"
                  value={newTask}
                  onChange={(e) => {
                    setNewTask(e.target.value);
                    if (validationError) setValidationError("");
                  }}
                  placeholder="What needs to be done?"
                  style={{
                    ...styles.input,
                    borderColor: validationError
                      ? "var(--terracotta)"
                      : "transparent",
                  }}
                />
                <span
                  style={{
                    ...styles.charCounter,
                    color:
                      newTask.length > 20
                        ? "var(--terracotta)"
                        : newTask.length > 15
                          ? "var(--copper)"
                          : "var(--sage)",
                  }}
                >
                  {newTask.length} / 20
                </span>
              </div>
              {validationError && (
                <p style={styles.errorMessage}>{validationError}</p>
              )}
            </div>
            <textarea
              value={newDescription}
              onChange={(e) => setNewDescription(e.target.value)}
              placeholder="Add a description (optional)"
              style={styles.textarea}
              rows={2}
            />
          </div>
          <button type="submit" style={styles.addButton}>
            <span style={styles.addIcon}>+</span>
            Add Task
          </button>
        </form>

        {/* Active Tasks */}
        {activeTasks.length > 0 && (
          <section
            style={{
              ...styles.section,
              animation: "fadeInUp 0.8s ease-out 0.2s backwards",
            }}
          >
            <h3 style={styles.sectionTitle}>Active</h3>
            <div style={styles.taskList}>
              {activeTasks.map((task, index) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  index={index}
                  isEditing={editingId === task.id}
                  isExpanded={expandedId === task.id}
                  editText={editText}
                  editDescription={editDescription}
                  editValidationError={editValidationError}
                  onEdit={startEdit}
                  onSave={saveEdit}
                  onCancel={cancelEdit}
                  onEditTextChange={setEditText}
                  onEditDescriptionChange={setEditDescription}
                  onEditValidationErrorChange={setEditValidationError}
                  onToggle={toggleComplete}
                  onDelete={deleteTask}
                  onToggleExpand={toggleExpand}
                />
              ))}
            </div>
          </section>
        )}

        {/* Completed Tasks */}
        {completedTasks.length > 0 && (
          <section
            style={{
              ...styles.section,
              animation: "fadeInUp 0.8s ease-out 0.3s backwards",
            }}
          >
            <h3 style={styles.sectionTitle}>Completed</h3>
            <div style={styles.taskList}>
              {completedTasks.map((task, index) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  index={index}
                  isEditing={editingId === task.id}
                  isExpanded={expandedId === task.id}
                  editText={editText}
                  editDescription={editDescription}
                  editValidationError={editValidationError}
                  onEdit={startEdit}
                  onSave={saveEdit}
                  onCancel={cancelEdit}
                  onEditTextChange={setEditText}
                  onEditDescriptionChange={setEditDescription}
                  onEditValidationErrorChange={setEditValidationError}
                  onToggle={toggleComplete}
                  onDelete={deleteTask}
                  onToggleExpand={toggleExpand}
                />
              ))}
            </div>
          </section>
        )}

        {tasks.length === 0 && mounted && (
          <div
            style={{
              ...styles.emptyState,
              animation: "fadeInUp 0.8s ease-out 0.2s backwards",
            }}
          >
            <p style={styles.emptyText}>Your canvas awaits.</p>
            <p style={styles.emptySubtext}>
              Begin by adding your first intention above.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    minHeight: "100vh",
    position: "relative",
    overflow: "hidden",
  },
  bgCircle1: {
    position: "fixed",
    top: "-10%",
    right: "-5%",
    width: "600px",
    height: "600px",
    borderRadius: "50%",
    background:
      "radial-gradient(circle, rgba(163, 177, 138, 0.15) 0%, transparent 70%)",
    pointerEvents: "none",
    zIndex: 0,
  },
  bgCircle2: {
    position: "fixed",
    bottom: "-15%",
    left: "-10%",
    width: "500px",
    height: "500px",
    borderRadius: "50%",
    background:
      "radial-gradient(circle, rgba(188, 108, 37, 0.1) 0%, transparent 70%)",
    pointerEvents: "none",
    zIndex: 0,
  },
  content: {
    maxWidth: "800px",
    margin: "0 auto",
    padding: "80px 32px",
    position: "relative",
    zIndex: 1,
  },
  header: {
    marginBottom: "64px",
  },
  title: {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: "96px",
    fontWeight: 700,
    lineHeight: 1,
    color: "var(--charcoal)",
    marginBottom: "8px",
    letterSpacing: "-0.02em",
  },
  subtitle: {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: "64px",
    fontWeight: 400,
    lineHeight: 1,
    color: "var(--forest)",
    fontStyle: "italic",
    marginBottom: "24px",
    letterSpacing: "-0.01em",
  },
  divider: {
    width: "120px",
    height: "3px",
    background:
      "linear-gradient(90deg, var(--terracotta) 0%, var(--copper) 100%)",
    marginBottom: "20px",
  },
  tagline: {
    fontSize: "16px",
    color: "var(--sage)",
    fontWeight: 400,
    letterSpacing: "0.05em",
    textTransform: "uppercase",
  },
  form: {
    marginBottom: "56px",
    display: "flex",
    gap: "16px",
    alignItems: "flex-start",
    flexWrap: "wrap",
  },
  formInputs: {
    flex: 1,
    minWidth: "300px",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  inputWrapper: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },
  inputWithCounter: {
    position: "relative",
    display: "flex",
    alignItems: "center",
  },
  charCounter: {
    position: "absolute",
    right: "20px",
    fontSize: "13px",
    fontWeight: 500,
    letterSpacing: "0.03em",
    pointerEvents: "none",
    transition: "color 0.3s ease",
  },
  input: {
    width: "100%",
    padding: "20px 80px 20px 24px",
    fontSize: "18px",
    fontFamily: "'Outfit', sans-serif",
    border: "2px solid transparent",
    borderRadius: "12px",
    background: "var(--warm-white)",
    color: "var(--charcoal)",
    outline: "none",
    boxShadow: "0 2px 8px var(--shadow)",
    transition: "all 0.3s ease",
  },
  errorMessage: {
    fontSize: "14px",
    color: "var(--terracotta)",
    fontWeight: 500,
    marginTop: "4px",
    marginLeft: "4px",
    animation: "fadeInUp 0.3s ease-out",
    letterSpacing: "0.02em",
  },
  textarea: {
    padding: "16px 24px",
    fontSize: "16px",
    fontFamily: "'Outfit', sans-serif",
    border: "2px solid transparent",
    borderRadius: "12px",
    background: "var(--warm-white)",
    color: "var(--charcoal)",
    outline: "none",
    boxShadow: "0 2px 8px var(--shadow)",
    transition: "all 0.3s ease",
    resize: "vertical",
    minHeight: "60px",
  },
  addButton: {
    padding: "20px 32px",
    fontSize: "16px",
    fontFamily: "'Outfit', sans-serif",
    fontWeight: 500,
    background: "linear-gradient(135deg, var(--forest) 0%, var(--sage) 100%)",
    color: "white",
    border: "none",
    borderRadius: "12px",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    gap: "8px",
    transition: "all 0.3s ease",
    boxShadow: "0 4px 12px rgba(58, 90, 64, 0.3)",
  },
  addIcon: {
    fontSize: "24px",
    lineHeight: 1,
  },
  section: {
    marginBottom: "48px",
  },
  sectionTitle: {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: "36px",
    fontWeight: 600,
    color: "var(--charcoal)",
    marginBottom: "24px",
    letterSpacing: "-0.01em",
  },
  taskList: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  emptyState: {
    textAlign: "center",
    padding: "80px 32px",
  },
  emptyText: {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: "32px",
    fontWeight: 400,
    color: "var(--charcoal)",
    marginBottom: "12px",
    fontStyle: "italic",
  },
  emptySubtext: {
    fontSize: "16px",
    color: "var(--sage)",
    fontWeight: 300,
  },
};
