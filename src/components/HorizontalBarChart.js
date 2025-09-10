import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const COLORS = ['#d32f2f', '#f57c00', '#fbc02d', '#388e3c'];

const HorizontalBarChart = ({ data, dataKey, nameKey, title }) => {
  return (
    <div className="horizontal-bar-chart-container" style={{ width: '100%', height: 250, backgroundColor: '#fff', borderRadius: 8, padding: 16, boxShadow: '0 1px 4px rgba(0,0,0,0.1)' }}>
      <h3 style={{ marginBottom: 16, color: '#333' }}>{title}</h3>
      <ResponsiveContainer width="100%" height="80%">
        <BarChart
          layout="vertical"
          data={data}
          margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
        >
          <XAxis type="number" />
          <YAxis dataKey={nameKey} type="category" width={120} />
          <Tooltip />
          <Bar dataKey={dataKey} barSize={20}>
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default HorizontalBarChart;
