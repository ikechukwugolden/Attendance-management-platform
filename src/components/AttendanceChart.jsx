// src/components/AttendanceChart.jsx
import React from 'react'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Area,
  ComposedChart,
} from 'recharts'

const AttendanceChart = () => {
  const data = [
    { date: 'Jan 10', present: 140, absent: 10, late: 6 },
    { date: 'Jan 11', present: 145, absent: 5, late: 6 },
    { date: 'Jan 12', present: 148, absent: 4, late: 4 },
    { date: 'Jan 13', present: 142, absent: 8, late: 6 },
    { date: 'Jan 14', present: 150, absent: 2, late: 4 },
    { date: 'Jan 15', present: 142, absent: 8, late: 6 },
    { date: 'Jan 16', present: 146, absent: 6, late: 4 },
  ]

  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis dataKey="date" stroke="#6b7280" />
          <YAxis stroke="#6b7280" />
          <Tooltip 
            contentStyle={{
              backgroundColor: 'white',
              border: '1px solid #e5e7eb',
              borderRadius: '0.5rem',
            }}
          />
          <Legend />
          <Area
            type="monotone"
            dataKey="present"
            stroke="#10b981"
            fill="#10b981"
            fillOpacity={0.1}
            strokeWidth={2}
          />
          <Line
            type="monotone"
            dataKey="absent"
            stroke="#ef4444"
            strokeWidth={2}
            dot={{ r: 4 }}
          />
          <Line
            type="monotone"
            dataKey="late"
            stroke="#f59e0b"
            strokeWidth={2}
            dot={{ r: 4 }}
          />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  )
}

export default AttendanceChart