import React, { useState } from "react";
import Widget from "./Widget";
import AddWidgetModal from "./AddWidgetModal";

export default function Category({ category, allCategories, onAdd, onRemove }) {
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="category">
      <h3 className="category-title">{category.name}</h3>
      <div className="widgets-grid">
        {category.widgets.map((widget) => (
          <Widget
            key={widget.id}
            widget={widget}
            categoryId={category.id}
            onRemove={onRemove}
          />
        ))}

        {/* Add Widget Placeholder */}
        <div className="widget widget-placeholder" onClick={() => setShowModal(true)}>
          <span className="add-widget-icon">+</span>
          <span className="add-widget-label">Add Widget</span>
        </div>
      </div>

      {showModal && (
        <AddWidgetModal
          category={category}
          allCategories={allCategories}
          onAdd={onAdd}
          onRemove={onRemove}
          onClose={() => setShowModal(false)}
        />
      )}
    </div>
  );
}
