import React, { useState, useEffect } from 'react';
import Category from './components/Category';
import AddWidgetModal from './components/AddWidgetModal';
import WidgetSearch from './components/WidgetSearch';
import Navbar from './components/Navbar';
import dashboardData from './data/dashboardData.json';
import './index.css';

function App() {
  const [categories, setCategories] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    setCategories(dashboardData.categories);
  }, []);

  const handleAddWidget = (categoryId, widgetName, widgetText) => {
    const newWidget = {
      id: Date.now(),
      name: widgetName,
      text: widgetText
    };

    setCategories(prevCategories =>
      prevCategories.map(category =>
        category.id === categoryId
          ? { ...category, widgets: [...category.widgets, newWidget] }
          : category
      )
    );
  };

  const handleRemoveWidget = (widgetId) => {
    setCategories(prevCategories =>
      prevCategories.map(category => ({
        ...category,
        widgets: category.widgets.filter(widget => widget.id !== widgetId)
      }))
    );
  };

  const hasVisibleWidgets = categories.some(category =>
    category.widgets.some(widget =>
      widget.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      widget.text.toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  return (
    <div className="dashboard">
      <Navbar />

      <div className="dashboard-header">
        <h1 className="dashboard-title">CNAPP Dashboard</h1>
        <button
          className="add-widget-btn"
          onClick={() => setIsModalOpen(true)}
        >
          + Add Widget
        </button>
      </div>

      <WidgetSearch
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
      />

      <div className="categories-container">
        {categories.map(category => (
          <Category
            key={category.id}
            category={category}
            onRemoveWidget={handleRemoveWidget}
            searchTerm={searchTerm}
          />
        ))}
      </div>

      {!hasVisibleWidgets && searchTerm && (
        <div className="no-results">
          No widgets found matching "{searchTerm}"
        </div>
      )}

      <AddWidgetModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAddWidget={handleAddWidget}
        categories={categories}
      />
    </div>
  );
}

export default App;
