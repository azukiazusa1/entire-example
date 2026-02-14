"use client";

import { useState, useEffect } from "react";

interface Task {
  id: string;
  text: string;
  description?: string;
  completed: boolean;
  createdAt: number;
}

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

interface TaskCardProps {
  task: Task;
  index: number;
  isEditing: boolean;
  isExpanded: boolean;
  editText: string;
  editDescription: string;
  editValidationError: string;
  onEdit: (task: Task) => void;
  onSave: () => void;
  onCancel: () => void;
  onEditTextChange: (text: string) => void;
  onEditDescriptionChange: (text: string) => void;
  onEditValidationErrorChange: (error: string) => void;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onToggleExpand: (id: string) => void;
}

function TaskCard({
  task,
  index,
  isEditing,
  isExpanded,
  editText,
  editDescription,
  editValidationError,
  onEdit,
  onSave,
  onCancel,
  onEditTextChange,
  onEditDescriptionChange,
  onEditValidationErrorChange,
  onToggle,
  onDelete,
  onToggleExpand,
}: TaskCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      style={{
        ...styles.taskCard,
        animation: `slideInRight 0.5s ease-out ${0.05 * index}s backwards`,
        transform: isHovered ? "translateX(4px)" : "translateX(0)",
        boxShadow: isHovered
          ? "0 8px 24px rgba(45, 45, 42, 0.15)"
          : "0 2px 8px rgba(45, 45, 42, 0.08)",
        flexDirection: isExpanded && task.description ? "column" : "row",
        alignItems: isExpanded && task.description ? "stretch" : "center",
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        style={{
          ...styles.taskContent,
          width: isExpanded && task.description ? "100%" : "auto",
        }}
      >
        <button
          onClick={() => onToggle(task.id)}
          style={{
            ...styles.checkbox,
            borderColor: task.completed ? "var(--forest)" : "var(--sage)",
            backgroundColor: task.completed ? "var(--forest)" : "transparent",
          }}
          aria-label={
            task.completed ? "Mark as incomplete" : "Mark as complete"
          }
        >
          {task.completed && <span style={styles.checkmark}>✓</span>}
        </button>

        {isEditing ? (
          <div style={styles.editContainer}>
            <div style={styles.editInputWrapper}>
              <div style={styles.inputWithCounter}>
                <input
                  type="text"
                  value={editText}
                  onChange={(e) => {
                    onEditTextChange(e.target.value);
                    if (editValidationError) onEditValidationErrorChange("");
                  }}
                  style={{
                    ...styles.editInput,
                    borderColor: editValidationError
                      ? "var(--terracotta)"
                      : "var(--forest)",
                  }}
                  autoFocus
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) onSave();
                    if (e.key === "Escape") onCancel();
                  }}
                />
                <span
                  style={{
                    ...styles.charCounter,
                    color:
                      editText.length > 20
                        ? "var(--terracotta)"
                        : editText.length > 15
                          ? "var(--copper)"
                          : "var(--sage)",
                  }}
                >
                  {editText.length} / 20
                </span>
              </div>
              {editValidationError && (
                <p style={styles.errorMessage}>{editValidationError}</p>
              )}
            </div>
            <textarea
              value={editDescription}
              onChange={(e) => onEditDescriptionChange(e.target.value)}
              placeholder="Add a description (optional)"
              style={styles.editTextarea}
              rows={3}
            />
            <div style={styles.editActions}>
              <button onClick={onSave} style={styles.saveButton}>
                Save
              </button>
              <button onClick={onCancel} style={styles.cancelButton}>
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <div style={styles.taskTextContainer}>
            <span
              style={{
                ...styles.taskText,
                textDecoration: task.completed ? "line-through" : "none",
                opacity: task.completed ? 0.6 : 1,
              }}
              onClick={() => onToggleExpand(task.id)}
            >
              {task.text}
            </span>
            {task.description && (
              <button
                onClick={() => onToggleExpand(task.id)}
                style={styles.expandButton}
                aria-label={isExpanded ? "Collapse" : "Expand"}
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  style={{
                    transform: isExpanded ? "rotate(180deg)" : "rotate(0deg)",
                    transition: "transform 0.2s ease",
                  }}
                >
                  <path
                    d="M4 6L8 10L12 6"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            )}
          </div>
        )}
      </div>

      {isExpanded && task.description && !isEditing && (
        <div style={styles.descriptionContainer}>
          <p style={styles.descriptionText}>{task.description}</p>
        </div>
      )}

      {!isEditing && (
        <div
          style={{
            ...styles.taskActions,
            alignSelf: isExpanded && task.description ? "flex-end" : "center",
            marginTop: isExpanded && task.description ? "12px" : "0",
          }}
        >
          <button
            onClick={() => onEdit(task)}
            style={styles.actionButton}
            aria-label="Edit task"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path
                d="M11.333 2.00004C11.5081 1.82494 11.716 1.68605 11.9447 1.59129C12.1735 1.49653 12.4187 1.44775 12.6663 1.44775C12.914 1.44775 13.1592 1.49653 13.3879 1.59129C13.6167 1.68605 13.8246 1.82494 13.9997 2.00004C14.1748 2.17513 14.3137 2.383 14.4084 2.61178C14.5032 2.84055 14.552 3.08575 14.552 3.33337C14.552 3.58099 14.5032 3.82619 14.4084 4.05497C14.3137 4.28374 14.1748 4.49161 13.9997 4.66671L4.99967 13.6667L1.33301 14.6667L2.33301 11L11.333 2.00004Z"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
          <button
            onClick={() => onDelete(task.id)}
            style={styles.actionButton}
            aria-label="Delete task"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path
                d="M2 4H3.33333H14"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M5.33301 4.00004V2.66671C5.33301 2.31309 5.47348 1.97395 5.7235 1.7239C5.97358 1.47385 6.31272 1.33337 6.66634 1.33337H9.33301C9.68663 1.33337 10.0258 1.47385 10.2758 1.7239C10.5259 1.97395 10.6663 2.31309 10.6663 2.66671V4.00004M12.6663 4.00004V13.3334C12.6663 13.687 12.5259 14.0261 12.2758 14.2762C12.0258 14.5262 11.6866 14.6667 11.333 14.6667H4.66634C4.31272 14.6667 3.97358 14.5262 3.7235 14.2762C3.47348 14.0261 3.33301 13.687 3.33301 13.3334V4.00004H12.6663Z"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      )}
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
  taskCard: {
    background: "var(--warm-white)",
    borderRadius: "16px",
    padding: "24px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "16px",
    boxShadow: "0 2px 8px var(--shadow)",
    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
    position: "relative",
    border: "1px solid rgba(163, 177, 138, 0.2)",
  },
  taskContent: {
    display: "flex",
    alignItems: "center",
    gap: "16px",
    flex: 1,
    minWidth: 0,
  },
  checkbox: {
    width: "28px",
    height: "28px",
    border: "2.5px solid",
    borderRadius: "50%",
    background: "transparent",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    transition: "all 0.3s ease",
    flexShrink: 0,
    padding: 0,
  },
  checkmark: {
    color: "white",
    fontSize: "16px",
    fontWeight: "bold",
  },
  taskTextContainer: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    flex: 1,
    cursor: "pointer",
  },
  taskText: {
    fontSize: "18px",
    color: "var(--charcoal)",
    fontWeight: 400,
    lineHeight: 1.5,
    transition: "all 0.3s ease",
    wordBreak: "break-word",
    flex: 1,
  },
  expandButton: {
    width: "24px",
    height: "24px",
    border: "none",
    borderRadius: "4px",
    background: "transparent",
    color: "var(--sage)",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    transition: "all 0.2s ease",
    padding: 0,
    flexShrink: 0,
  },
  descriptionContainer: {
    marginTop: "12px",
    paddingTop: "12px",
    borderTop: "1px solid rgba(163, 177, 138, 0.2)",
  },
  descriptionText: {
    fontSize: "15px",
    color: "var(--charcoal)",
    opacity: 0.8,
    lineHeight: 1.6,
    whiteSpace: "pre-wrap",
    wordBreak: "break-word",
  },
  taskActions: {
    display: "flex",
    gap: "8px",
    opacity: 1,
  },
  actionButton: {
    width: "36px",
    height: "36px",
    border: "none",
    borderRadius: "8px",
    background: "transparent",
    color: "var(--sage)",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    transition: "all 0.2s ease",
    padding: 0,
  },
  editContainer: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  editInputWrapper: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },
  editInput: {
    width: "100%",
    padding: "12px 80px 12px 16px",
    fontSize: "18px",
    fontFamily: "'Outfit', sans-serif",
    border: "2px solid var(--forest)",
    borderRadius: "8px",
    background: "var(--warm-white)",
    color: "var(--charcoal)",
    outline: "none",
  },
  editTextarea: {
    width: "100%",
    padding: "12px 16px",
    fontSize: "15px",
    fontFamily: "'Outfit', sans-serif",
    border: "2px solid var(--sage)",
    borderRadius: "8px",
    background: "var(--warm-white)",
    color: "var(--charcoal)",
    outline: "none",
    resize: "vertical",
    minHeight: "80px",
  },
  editActions: {
    display: "flex",
    gap: "8px",
  },
  saveButton: {
    padding: "8px 20px",
    fontSize: "14px",
    fontFamily: "'Outfit', sans-serif",
    fontWeight: 500,
    background: "var(--forest)",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    transition: "all 0.2s ease",
  },
  cancelButton: {
    padding: "8px 20px",
    fontSize: "14px",
    fontFamily: "'Outfit', sans-serif",
    fontWeight: 500,
    background: "transparent",
    color: "var(--sage)",
    border: "1px solid var(--sage)",
    borderRadius: "6px",
    cursor: "pointer",
    transition: "all 0.2s ease",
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
