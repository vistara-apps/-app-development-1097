import React from 'react'

function RevenueChart() {
  // Mock data for the chart
  const data = [
    { day: 'Mon', revenue: 120 },
    { day: 'Tue', revenue: 180 },
    { day: 'Wed', revenue: 250 },
    { day: 'Thu', revenue: 200 },
    { day: 'Fri', revenue: 300 },
    { day: 'Sat', revenue: 380 },
    { day: 'Sun', revenue: 290 },
  ]

  const maxRevenue = Math.max(...data.map(d => d.revenue))

  return (
    <div className="space-y-4">
      <div className="flex items-end justify-between h-64 space-x-2">
        {data.map((item, index) => {
          const height = (item.revenue / maxRevenue) * 100
          return (
            <div key={index} className="flex flex-col items-center flex-1">
              <div className="w-full bg-gray-100 rounded-sm relative overflow-hidden" style={{ height: '200px' }}>
                <div
                  className="absolute bottom-0 w-full bg-primary rounded-sm transition-all duration-500"
                  style={{ height: `${height}%` }}
                />
              </div>
              <span className="text-sm text-muted mt-2">{item.day}</span>
            </div>
          )
        })}
      </div>
      <div className="flex justify-between text-sm text-muted">
        <span>Daily Revenue</span>
        <span>Peak: ${maxRevenue}</span>
      </div>
    </div>
  )
}

export default RevenueChart