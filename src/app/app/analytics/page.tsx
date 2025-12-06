'use client';

import React, { useState } from 'react';

export default function AnalyticsPage() {
  const [timeRange, setTimeRange] = useState<'7d' | '30d' | '90d' | '12m'>('30d');

  const overviewStats = [
    { 
      label: 'Total Visitors', 
      value: '24,892', 
      change: '+12.5%', 
      isPositive: true, 
      icon: (
        <svg className="w-5 h-5 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
        </svg>
      ),
    },
    { 
      label: 'Total Conversions', 
      value: '1,847', 
      change: '+8.3%', 
      isPositive: true, 
      icon: (
        <svg className="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
    { 
      label: 'Avg. Conversion Rate', 
      value: '7.4%', 
      change: '+2.1%', 
      isPositive: true, 
      icon: (
        <svg className="w-5 h-5 text-violet-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
        </svg>
      ),
    },
    { 
      label: 'Revenue Generated', 
      value: '$68,420', 
      change: '-3.2%', 
      isPositive: false, 
      icon: (
        <svg className="w-5 h-5 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
  ];

  const projectPerformance = [
    { name: 'SaaS Startup Landing', visitors: 8500, conversions: 1062, rate: 12.5, revenue: 22000, change: '+18%' },
    { name: 'E-commerce Funnel', visitors: 6200, conversions: 421, rate: 6.8, revenue: 15000, change: '+5%' },
    { name: 'Acme Corp Website', visitors: 4500, conversions: 414, rate: 9.2, revenue: 12000, change: '+12%' },
    { name: 'Fitness App Launch', visitors: 3100, conversions: 251, rate: 8.1, revenue: 8500, change: '-3%' },
    { name: 'Agency Portfolio', visitors: 2592, conversions: 290, rate: 11.2, revenue: 5500, change: '+22%' },
  ];

  const topSources = [
    { name: 'Google Ads', visitors: 8920, percentage: 35.8 },
    { name: 'Direct', visitors: 6450, percentage: 25.9 },
    { name: 'Facebook', visitors: 4280, percentage: 17.2 },
    { name: 'LinkedIn', visitors: 3120, percentage: 12.5 },
    { name: 'Twitter/X', visitors: 2122, percentage: 8.5 },
  ];

  const recentActivity = [
    { project: 'Acme Corp Website', event: 'New conversion', time: '2 mins ago', value: '+$350' },
    { project: 'SaaS Startup Landing', event: 'Milestone reached', time: '15 mins ago', value: '1000 visitors' },
    { project: 'E-commerce Funnel', event: 'New conversion', time: '1 hour ago', value: '+$125' },
    { project: 'Fitness App Launch', event: 'A/B test winner', time: '3 hours ago', value: 'Variant B' },
    { project: 'Acme Corp Website', event: 'New conversion', time: '5 hours ago', value: '+$480' },
  ];

  // Mock chart data - represented as bars
  const chartData = [
    { label: 'Mon', visitors: 3200, conversions: 240 },
    { label: 'Tue', visitors: 4100, conversions: 312 },
    { label: 'Wed', visitors: 3800, conversions: 285 },
    { label: 'Thu', visitors: 4500, conversions: 380 },
    { label: 'Fri', visitors: 5200, conversions: 420 },
    { label: 'Sat', visitors: 2800, conversions: 185 },
    { label: 'Sun', visitors: 2100, conversions: 145 },
  ];

  const maxVisitors = Math.max(...chartData.map(d => d.visitors));

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Analytics</h1>
          <p className="mt-1 text-gray-500">
            Track performance across all your projects
          </p>
        </div>
        
        {/* Time Range Selector */}
        <div className="flex bg-gray-100 rounded-xl p-1">
          {([
            { id: '7d', label: '7 days' },
            { id: '30d', label: '30 days' },
            { id: '90d', label: '90 days' },
            { id: '12m', label: '12 months' },
          ] as const).map((option) => (
            <button
              key={option.id}
              onClick={() => setTimeRange(option.id)}
              className={`px-4 py-2 text-sm font-medium rounded-lg transition-all ${
                timeRange === option.id
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {overviewStats.map((stat) => (
          <div key={stat.label} className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
            <div className="flex items-center gap-2 mb-2">
              {stat.icon}
              <span className="text-sm text-gray-500">{stat.label}</span>
            </div>
            <div className="flex items-end gap-2">
              <span className="text-2xl font-bold text-gray-900">{stat.value}</span>
              <span className={`text-sm font-medium ${stat.isPositive ? 'text-emerald-600' : 'text-red-500'}`}>
                {stat.change}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Traffic Chart */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900">Traffic Overview</h2>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-indigo-500"></div>
                <span className="text-xs text-gray-500">Visitors</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
                <span className="text-xs text-gray-500">Conversions</span>
              </div>
            </div>
          </div>
          
          {/* Bar Chart */}
          <div className="flex items-end justify-between gap-3 h-48">
            {chartData.map((data) => (
              <div key={data.label} className="flex-1 flex flex-col items-center gap-2">
                <div className="w-full flex items-end justify-center gap-1 h-40">
                  <div
                    className="w-1/2 bg-indigo-500 rounded-t-md"
                    style={{ height: `${(data.visitors / maxVisitors) * 100}%` }}
                  />
                  <div
                    className="w-1/2 bg-emerald-500 rounded-t-md"
                    style={{ height: `${(data.conversions / (maxVisitors / 8)) * 100}%` }}
                  />
                </div>
                <span className="text-xs text-gray-500">{data.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Traffic Sources */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-6">Traffic Sources</h2>
          <div className="space-y-4">
            {topSources.map((source, index) => (
              <div key={source.name}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-900">{source.name}</span>
                  <span className="text-sm text-gray-500">{source.percentage}%</span>
                </div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${
                      index === 0 ? 'bg-indigo-500' :
                      index === 1 ? 'bg-violet-500' :
                      index === 2 ? 'bg-blue-500' :
                      index === 3 ? 'bg-emerald-500' :
                      'bg-amber-500'
                    }`}
                    style={{ width: `${source.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Project Performance Table */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900">Project Performance</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50">
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Project
                </th>
                <th className="px-6 py-3 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Visitors
                </th>
                <th className="px-6 py-3 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Conversions
                </th>
                <th className="px-6 py-3 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Rate
                </th>
                <th className="px-6 py-3 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Revenue
                </th>
                <th className="px-6 py-3 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Change
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {projectPerformance.map((project, index) => (
                <tr key={project.name} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-2 h-2 rounded-full ${
                        index === 0 ? 'bg-indigo-500' :
                        index === 1 ? 'bg-violet-500' :
                        index === 2 ? 'bg-blue-500' :
                        index === 3 ? 'bg-emerald-500' :
                        'bg-amber-500'
                      }`} />
                      <span className="font-medium text-gray-900">{project.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right text-gray-600">
                    {project.visitors.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 text-right text-gray-600">
                    {project.conversions.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700">
                      {project.rate}%
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right font-semibold text-gray-900">
                    ${project.revenue.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <span className={`font-medium ${
                      project.change.startsWith('+') ? 'text-emerald-600' : 'text-red-500'
                    }`}>
                      {project.change}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Conversion Funnel */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-6">Aggregate Funnel</h2>
          <div className="space-y-4">
            {[
              { stage: 'Awareness', value: 24892, percent: 100 },
              { stage: 'Interest', value: 12446, percent: 50 },
              { stage: 'Consideration', value: 4978, percent: 20 },
              { stage: 'Conversion', value: 1847, percent: 7.4 },
            ].map((item, index) => (
              <div key={item.stage}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-900">{item.stage}</span>
                  <span className="text-sm text-gray-500">{item.value.toLocaleString()}</span>
                </div>
                <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${
                      index === 0 ? 'bg-indigo-500' :
                      index === 1 ? 'bg-violet-500' :
                      index === 2 ? 'bg-blue-500' :
                      'bg-emerald-500'
                    }`}
                    style={{ width: `${item.percent}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900">Recent Activity</h2>
            <button className="text-sm text-indigo-600 font-medium hover:text-indigo-700">
              View all
            </button>
          </div>
          <div className="space-y-4">
            {recentActivity.map((activity, index) => (
              <div key={index} className="flex items-start gap-3">
                <div className={`w-2 h-2 mt-2 rounded-full ${
                  activity.event.includes('conversion') ? 'bg-emerald-500' :
                  activity.event.includes('Milestone') ? 'bg-indigo-500' :
                  activity.event.includes('test') ? 'bg-violet-500' :
                  'bg-gray-300'
                }`} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-900">
                    <span className="font-medium">{activity.project}</span>
                    <span className="text-gray-500"> — {activity.event}</span>
                  </p>
                  <p className="text-xs text-gray-400">{activity.time}</p>
                </div>
                <span className="text-sm font-semibold text-gray-900">{activity.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
