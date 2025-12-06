import React from 'react';
import Link from 'next/link';

export const Hero: React.FC = () => {
  return (
    <section className="relative pt-32 lg:pt-40 pb-20 lg:pb-32 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-indigo-50/50 via-white to-white -z-10" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-gradient-to-br from-indigo-100/40 to-violet-100/40 rounded-full blur-3xl -z-10" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-50 rounded-full mb-8">
            <span className="w-2 h-2 bg-indigo-600 rounded-full animate-pulse" />
            <span className="text-sm font-medium text-indigo-700">Now in public beta</span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-[1.1] tracking-tight mb-6">
            Track client funnels.
            <br />
            <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
              Prove your value.
            </span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto mb-10 leading-relaxed">
            The simple dashboard for freelancers and agencies to track projects, visualize funnel performance, and show clients exactly where conversions happen.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Link
              href="/register"
              className="w-full sm:w-auto px-8 py-4 bg-gray-900 text-white text-base font-semibold rounded-xl hover:bg-gray-800 transition-all shadow-lg shadow-gray-900/20 hover:shadow-xl hover:shadow-gray-900/30 hover:-translate-y-0.5"
            >
              Start free trial
            </Link>
            <Link
              href="#demo"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-gray-700 text-base font-semibold rounded-xl border border-gray-200 hover:bg-gray-50 hover:border-gray-300 transition-all"
            >
              <svg className="w-5 h-5 text-gray-500" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
              </svg>
              Watch demo
            </Link>
          </div>

          {/* Social proof */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-gray-500">
            <div className="flex items-center gap-2">
              <div className="flex -space-x-2">
                {['bg-indigo-500', 'bg-violet-500', 'bg-blue-500', 'bg-emerald-500'].map((color, i) => (
                  <div key={i} className={`w-8 h-8 ${color} rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-medium`}>
                    {['S', 'M', 'E', 'J'][i]}
                  </div>
                ))}
              </div>
              <span className="font-medium text-gray-700">500+ users</span>
            </div>
            <div className="hidden sm:block w-px h-4 bg-gray-200" />
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <svg key={i} className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
              <span className="ml-1 font-medium text-gray-700">4.9/5 rating</span>
            </div>
          </div>
        </div>

        {/* Dashboard Preview */}
        <div className="mt-16 lg:mt-20 relative">
          <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent z-10 pointer-events-none h-32 bottom-0 top-auto" />
          
          <div className="relative mx-auto max-w-5xl">
            {/* Browser chrome */}
            <div className="bg-gray-900 rounded-t-2xl px-4 py-3 flex items-center gap-2">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 bg-red-500 rounded-full" />
                <div className="w-3 h-3 bg-yellow-500 rounded-full" />
                <div className="w-3 h-3 bg-green-500 rounded-full" />
              </div>
              <div className="flex-1 mx-4">
                <div className="bg-gray-800 rounded-lg px-4 py-1.5 text-sm text-gray-400 max-w-md mx-auto text-center">
                  app.funnelcraft.io/dashboard
                </div>
              </div>
            </div>
            
            {/* Dashboard content */}
            <div className="bg-gray-100 rounded-b-2xl p-4 lg:p-6 shadow-2xl shadow-gray-900/20 border border-gray-200 border-t-0">
              <div className="bg-white rounded-xl p-6 shadow-sm">
                {/* Header */}
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-100">
                  <div>
                    <h3 className="font-semibold text-gray-900">Project Overview</h3>
                    <p className="text-sm text-gray-500">Acme Corp Website Redesign</p>
                  </div>
                  <span className="px-3 py-1 bg-emerald-50 text-emerald-700 text-sm font-medium rounded-full">Active</span>
                </div>
                
                {/* Stats */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                  <div className="p-4 rounded-xl bg-indigo-50 border border-indigo-100">
                    <p className="text-xs text-gray-500 mb-1">Total Visitors</p>
                    <p className="text-xl font-bold text-gray-900">12,847</p>
                    <p className="text-xs text-emerald-600 font-medium">+12%</p>
                  </div>
                  <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-100">
                    <p className="text-xs text-gray-500 mb-1">Conversions</p>
                    <p className="text-xl font-bold text-gray-900">1,284</p>
                    <p className="text-xs text-emerald-600 font-medium">+8%</p>
                  </div>
                  <div className="p-4 rounded-xl bg-violet-50 border border-violet-100">
                    <p className="text-xs text-gray-500 mb-1">Conv. Rate</p>
                    <p className="text-xl font-bold text-gray-900">9.99%</p>
                    <p className="text-xs text-emerald-600 font-medium">+2.3%</p>
                  </div>
                  <div className="p-4 rounded-xl bg-blue-50 border border-blue-100">
                    <p className="text-xs text-gray-500 mb-1">Revenue</p>
                    <p className="text-xl font-bold text-gray-900">$48.2K</p>
                    <p className="text-xs text-emerald-600 font-medium">+15%</p>
                  </div>
                </div>

                {/* Funnel visualization */}
                <div className="flex items-end justify-between gap-3 h-32">
                  {[
                    { label: 'Awareness', value: 100, color: 'bg-indigo-500' },
                    { label: 'Interest', value: 72, color: 'bg-violet-500' },
                    { label: 'Consider', value: 45, color: 'bg-blue-500' },
                    { label: 'Convert', value: 28, color: 'bg-emerald-500' },
                  ].map((stage) => (
                    <div key={stage.label} className="flex-1 flex flex-col items-center">
                      <div
                        className={`w-full ${stage.color} rounded-t-lg transition-all`}
                        style={{ height: `${stage.value}%` }}
                      />
                      <p className="text-xs text-gray-500 mt-2 font-medium">{stage.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
