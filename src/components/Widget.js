import React from 'react';
import DonutChart from './DonutChart';
import HorizontalBarChart from './HorizontalBarChart';

const Widget = ({ widget, onRemove }) => {
  // If widget has chartData and chartType is donut, render DonutChart
  if (widget.chartData && widget.chartType === 'donut') {
    return (
      <div className="widget">
        <button
          className="widget-remove"
          onClick={() => onRemove(widget.id)}
          aria-label="Remove widget"
        >
          ×
        </button>
        <DonutChart
          data={widget.chartData}
          dataKey="value"
          nameKey="name"
          title={widget.name}
        />
      </div>
    );
  }

  // If widget has chartData and chartType is horizontalBar, render HorizontalBarChart
  if (widget.chartData && widget.chartType === 'horizontalBar') {
    return (
      <div className="widget">
        <button
          className="widget-remove"
          onClick={() => onRemove(widget.id)}
          aria-label="Remove widget"
        >
          ×
        </button>
        <HorizontalBarChart
          data={widget.chartData}
          dataKey="value"
          nameKey="name"
          title={widget.name}
        />
      </div>
    );
  }

  // Default widget rendering
  return (
    <div className="widget">
      <button
        className="widget-remove"
        onClick={() => onRemove(widget.id)}
        aria-label="Remove widget"
      >
        ×
      </button>
      <div className="widget-title">{widget.name}</div>
      <div className="widget-text">{widget.text}</div>
    </div>
  );
};

export default Widget;
