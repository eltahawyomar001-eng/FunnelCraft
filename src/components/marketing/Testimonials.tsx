import React from 'react';

export const Testimonials: React.FC = () => {
  const testimonials = [
    {
      name: 'Sarah Chen',
      role: 'Freelance Web Designer',
      company: 'Chen Design Studio',
      initials: 'SC',
      quote: 'FunnelCraft helped me show clients exactly where their funnel was breaking. I closed 3 more retainer deals this quarter by proving my value with real data.',
      color: 'from-indigo-500 to-violet-500',
      metric: '3x',
      metricLabel: 'more retainer deals',
    },
    {
      name: 'Marcus Rodriguez',
      role: 'Agency Owner',
      company: 'GrowthLab Agency',
      initials: 'MR',
      quote: 'We used to track client funnels in spreadsheets. FunnelCraft saves us hours every week and makes us look way more professional in client meetings.',
      color: 'from-violet-500 to-purple-500',
      metric: '10+',
      metricLabel: 'hours saved weekly',
    },
    {
      name: 'Emily Watson',
      role: 'Marketing Consultant',
      company: 'Watson Marketing',
      initials: 'EW',
      quote: 'The simplicity is what sold me. I can onboard a new client project in under 5 minutes and immediately start tracking what matters.',
      color: 'from-blue-500 to-indigo-500',
      metric: '5 min',
      metricLabel: 'to onboard clients',
    },
  ];

  return (
    <section id="testimonials" className="py-24 lg:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-gray-50 to-white -z-10" />
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-gradient-to-r from-indigo-50/30 to-transparent rounded-full blur-3xl -z-10 -translate-y-1/2" />
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-gradient-to-l from-violet-50/30 to-transparent rounded-full blur-3xl -z-10 -translate-y-1/2" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-50 rounded-full mb-6">
            <div className="w-1.5 h-1.5 bg-indigo-600 rounded-full" />
            <span className="text-sm font-semibold text-indigo-700">Testimonials</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            Trusted by freelancers
            <span className="block bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
              & agencies worldwide
            </span>
          </h2>
          <p className="text-lg lg:text-xl text-gray-600 leading-relaxed">
            See how professionals are using FunnelCraft to deliver better results and grow their businesses.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="group relative bg-white rounded-3xl p-8 shadow-sm border border-gray-100 hover:shadow-xl hover:border-gray-200 transition-all duration-500"
            >
              {/* Metric badge */}
              <div className="absolute -top-4 right-8">
                <div className={`bg-gradient-to-r ${testimonial.color} text-white px-4 py-2 rounded-full shadow-lg`}>
                  <span className="font-bold">{testimonial.metric}</span>
                  <span className="text-white/80 text-sm ml-1">{testimonial.metricLabel}</span>
                </div>
              </div>
              
              {/* Quote icon */}
              <div className="mb-6">
                <svg className="w-10 h-10 text-indigo-100" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
              </div>

              {/* Quote */}
              <p className="text-gray-700 leading-relaxed text-lg mb-8">
                {testimonial.quote}
              </p>

              {/* Author */}
              <div className="flex items-center gap-4 pt-6 border-t border-gray-100">
                <div className={`w-14 h-14 bg-gradient-to-br ${testimonial.color} rounded-2xl flex items-center justify-center text-white font-bold text-lg shadow-lg`}>
                  {testimonial.initials}
                </div>
                <div>
                  <div className="font-bold text-gray-900">{testimonial.name}</div>
                  <div className="text-sm text-gray-500">{testimonial.role}</div>
                  <div className="text-xs text-indigo-600 font-medium">{testimonial.company}</div>
                </div>
              </div>

              {/* Stars */}
              <div className="absolute top-8 right-8 flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { value: '500+', label: 'Active users' },
            { value: '2,000+', label: 'Projects tracked' },
            { value: '98%', label: 'Customer satisfaction' },
            { value: '4.9/5', label: 'Average rating' },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent mb-2">
                {stat.value}
              </div>
              <div className="text-gray-500 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
