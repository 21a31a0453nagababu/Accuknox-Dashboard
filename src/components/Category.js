import React from 'react';
import Widget from './Widget';

const Category = ({ category, onRemoveWidget, searchTerm }) => {
  const filteredWidgets = category.widgets.filter(widget =>
    widget.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    widget.text.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (filteredWidgets.length === 0 && searchTerm) {
    return null;
  }

  return (
    <div className="category">
      <h2 className="category-title">{category.name}</h2>
      <div className="widgets-container">
        {filteredWidgets.map(widget => (
          <Widget
            key={widget.id}
            widget={widget}
            onRemove={onRemoveWidget}
          />
        ))}
      </div>
    </div>
  );
};

export default Category;
