import React, { useState } from "react";

export default function AddWidgetModal({ category, allCategories, onAdd, onRemove, onClose }) {
  const [activeTab, setActiveTab] = useState(category.id);
  const [search, setSearch] = useState("");
  const [newName, setNewName] = useState("");
  const [newText, setNewText] = useState("");

  // Collect all widgets across all categories for searching
  const allWidgets = allCategories.flatMap((cat) =>
    cat.widgets.map((w) => ({ ...w, categoryId: cat.id, categoryName: cat.name }))
  );

  const filteredWidgets = search
    ? allWidgets.filter((w) =>
        w.name.toLowerCase().includes(search.toLowerCase())
      )
    : null;

  const activeCategory = allCategories.find((c) => c.id === activeTab);

  const handleCheckboxChange = (widget, checked) => {
    if (!checked) {
      onRemove(widget.categoryId, widget.id);
    }
  };

  const handleAddNew = () => {
    if (!newName.trim()) return;
    onAdd(activeTab, newName.trim(), newText.trim());
    setNewName("");
    setNewText("");
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <div className="modal-header">
          <h3>Add Widget</h3>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>
        <p className="modal-subtitle">Personalise your dashboard by adding the following widget</p>

        {/* Search */}
        <input
          className="modal-search"
          placeholder="Search widgets..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {search ? (
          // Search results mode
          <div className="modal-search-results">
            {filteredWidgets.length === 0 && (
              <p className="no-results">No widgets found.</p>
            )}
            {filteredWidgets.map((w) => (
              <label key={w.id} className="widget-check-row">
                <input
                  type="checkbox"
                  defaultChecked
                  onChange={(e) => handleCheckboxChange(w, e.target.checked)}
                />
                <span>{w.name}</span>
                <span className="widget-cat-badge">{w.categoryName}</span>
              </label>
            ))}
          </div>
        ) : (
          <>
            {/* Category Tabs */}
            <div className="modal-tabs">
              {allCategories.map((cat) => (
                <button
                  key={cat.id}
                  className={`modal-tab ${activeTab === cat.id ? "active" : ""}`}
                  onClick={() => setActiveTab(cat.id)}
                >
                  {cat.name.split(" ")[0]}
                </button>
              ))}
            </div>

            {/* Existing Widgets Checklist */}
            <div className="modal-widget-list">
              {activeCategory?.widgets.map((w) => (
                <label key={w.id} className="widget-check-row">
                  <input
                    type="checkbox"
                    defaultChecked
                    onChange={(e) => {
                      if (!e.target.checked) onRemove(activeTab, w.id);
                    }}
                  />
                  <span>{w.name}</span>
                </label>
              ))}
              {activeCategory?.widgets.length === 0 && (
                <p className="no-results">No widgets in this category yet.</p>
              )}
            </div>

            {/* Add New Widget Form */}
            <div className="modal-add-form">
              <p className="add-form-label">Add new widget:</p>
              <input
                className="add-form-input"
                placeholder="Widget Name *"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
              />
              <input
                className="add-form-input"
                placeholder="Widget Text"
                value={newText}
                onChange={(e) => setNewText(e.target.value)}
              />
            </div>
          </>
        )}

        {/* Footer Buttons */}
        <div className="modal-footer">
          <button className="btn-cancel" onClick={onClose}>Cancel</button>
          {!search && (
            <button className="btn-confirm" onClick={handleAddNew}>
              + Add Widget
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
