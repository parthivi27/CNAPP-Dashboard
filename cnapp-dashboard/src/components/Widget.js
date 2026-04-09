import React from "react";

export default function Widget({ widget, categoryId, onRemove }) {
  return (
    <div className="widget">
      <div className="widget-header">
        <span className="widget-name">{widget.name}</span>
        <button
          className="widget-remove-btn"
          onClick={() => onRemove(categoryId, widget.id)}
          title="Remove widget"
        >
          ✕
        </button>
      </div>
      <div className="widget-body">
        <p className="widget-text">{widget.text}</p>
      </div>
    </div>
  );
}
