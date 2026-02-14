"use client";

import { useState } from "react";
import { Task } from "../types/Task";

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

export function TaskCard({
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
  errorMessage: {
    fontSize: "14px",
    color: "var(--terracotta)",
    fontWeight: 500,
    marginTop: "4px",
    marginLeft: "4px",
    animation: "fadeInUp 0.3s ease-out",
    letterSpacing: "0.02em",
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
};
