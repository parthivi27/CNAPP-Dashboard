import React, { useState } from "react";
import Category from "./components/Category";
import AddWidgetModal from "./components/AddWidgetModal";
import { useDashboard } from "./store/useDashboard";
import "./App.css";

export default function App() {
  const { dashboard, addWidget, removeWidget } = useDashboard();
  const [showGlobalModal, setShowGlobalModal] = useState(false);

  return (
    <div className="app">
      {/* Top Header */}
      <header className="topbar">
        <div className="topbar-breadcrumb">
          <span className="breadcrumb-home">Home</span>
          <span className="breadcrumb-sep"> &rsaquo; </span>
          <span className="breadcrumb-current">Dashboard V2</span>
        </div>
        <input className="topbar-search" placeholder="🔍 Search anything..." />
        <div className="topbar-actions">
          <span className="topbar-user">👤 Admin</span>
        </div>
      </header>

      {/* Dashboard Content */}
      <main className="main-content">
        {/* Dashboard Title Bar */}
        <div className="dashboard-titlebar">
          <h2 className="dashboard-title">CNAPP Dashboard</h2>
          <div className="dashboard-controls">
            <button
              className="btn-add-widget"
              onClick={() => setShowGlobalModal(true)}
            >
              + Add Widget
            </button>
            <button className="btn-icon" title="Refresh">↻</button>
            <select className="time-filter">
              <option>Last 2 days</option>
              <option>Last 7 days</option>
              <option>Last 30 days</option>
            </select>
          </div>
        </div>

        {/* Categories */}
        {dashboard.categories.map((category) => (
          <Category
            key={category.id}
            category={category}
            allCategories={dashboard.categories}
            onAdd={addWidget}
            onRemove={removeWidget}
          />
        ))}
      </main>

      {/* Global Add Widget Modal */}
      {showGlobalModal && (
        <AddWidgetModal
          category={dashboard.categories[0]}
          allCategories={dashboard.categories}
          onAdd={addWidget}
          onRemove={removeWidget}
          onClose={() => setShowGlobalModal(false)}
        />
      )}
    </div>
  );
}
