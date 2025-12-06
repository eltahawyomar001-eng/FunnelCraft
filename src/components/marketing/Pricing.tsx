import React from 'react';
import Link from 'next/link';

export const Pricing: React.FC = () => {
  const plans = [
    {
      name: 'Free',
      price: '$0',
      period: 'forever',
      description: 'Perfect for trying out FunnelCraft',
      features: [
        '1 client project',
        'Up to 3 funnel stages',
        'Basic task management',
        'Email support',
      ],
      limitations: [
        'No advanced analytics',
        'No team members',
      ],
      cta: 'Get started free',
      highlighted: false,
    },
    {
      name: 'Pro',
      price: '$29',
      period: 'per month',
      description: 'For serious freelancers and consultants',
      features: [
        'Up to 10 client projects',
        'Unlimited funnel stages',
        'Advanced analytics',
        'Task management with deadlines',
        'Priority email support',
        'Export reports (PDF)',
      ],
      limitations: [],
      cta: 'Start 14-day trial',
      highlighted: true,
    },
    {
      name: 'Agency',
      price: '$99',
      period: 'per month',
      description: 'Built for teams and agencies',
      features: [
        'Unlimited client projects',
        'Unlimited funnel stages',
        'Advanced analytics & reporting',
        'Team accounts (up to 5 seats)',
        'Priority support',
        'Custom branding',
        'Dedicated success manager',
      ],
      limitations: [],
      cta: 'Start 14-day trial',
      highlighted: false,
    },
  ];

  const faqs = [
    {
      question: 'Can I cancel anytime?',
      answer: 'Yes, you can cancel your subscription at any time. No questions asked, no hidden fees.',
    },
    {
      question: 'Do you offer refunds?',
      answer: 'We offer a 30-day money-back guarantee. If you\'re not satisfied, we\'ll refund your payment.',
    },
    {
      question: 'How long does setup take?',
      answer: 'Most users are up and running in under 5 minutes. Sign up, add your first project, and start tracking.',
    },
    {
      question: 'Can I switch plans later?',
      answer: 'Absolutely! Upgrade or downgrade anytime. Changes take effect on your next billing cycle.',
    },
  ];

  return (
    <section id="pricing" className="py-24 lg:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-50 to-white -z-10" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-gradient-to-br from-indigo-50/40 to-violet-50/40 rounded-full blur-3xl -z-10" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-50 rounded-full mb-6">
            <div className="w-1.5 h-1.5 bg-indigo-600 rounded-full" />
            <span className="text-sm font-semibold text-indigo-700">Pricing</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            Simple, transparent
            <span className="block bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
              pricing for everyone
            </span>
          </h2>
          <p className="text-lg lg:text-xl text-gray-600 leading-relaxed">
            Start free, upgrade when you're ready. No hidden fees, cancel anytime.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid lg:grid-cols-3 gap-8 mb-20">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative bg-white rounded-3xl p-8 lg:p-10 border transition-all duration-500 ${
                plan.highlighted 
                  ? 'border-indigo-200 shadow-xl shadow-indigo-500/10 scale-105 lg:scale-110' 
                  : 'border-gray-100 shadow-sm hover:shadow-lg hover:border-gray-200'
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-5 left-1/2 -translate-x-1/2">
                  <span className="bg-gradient-to-r from-indigo-600 to-violet-600 text-white text-sm font-semibold px-5 py-2 rounded-full shadow-lg shadow-indigo-500/25">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="mb-8">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                <p className="text-gray-500 text-sm">{plan.description}</p>
              </div>

              <div className="flex items-baseline gap-1 mb-8">
                <span className="text-5xl font-bold text-gray-900">{plan.price}</span>
                <span className="text-gray-500">/ {plan.period}</span>
              </div>

              <ul className="space-y-4 mb-10">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <svg
                      className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
                {plan.limitations.map((limitation, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <svg
                      className="w-5 h-5 text-gray-300 flex-shrink-0 mt-0.5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                    <span className="text-gray-400">{limitation}</span>
                  </li>
                ))}
              </ul>

              <Link 
                href="/register" 
                className={`block w-full py-4 px-6 text-center font-semibold rounded-xl transition-all duration-300 ${
                  plan.highlighted
                    ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-500/25 hover:shadow-xl hover:shadow-indigo-500/30 hover:-translate-y-0.5'
                    : 'bg-gray-900 text-white hover:bg-gray-800'
                }`}
              >
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>

        {/* FAQ Section */}
        <div className="max-w-4xl mx-auto">
          <h3 className="text-2xl font-bold text-gray-900 text-center mb-12">
            Frequently asked questions
          </h3>
          <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            {faqs.map((faq, index) => (
              <div key={index} className="group">
                <h4 className="font-bold text-gray-900 mb-3 flex items-start gap-3">
                  <span className="w-6 h-6 bg-indigo-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg className="w-4 h-4 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </span>
                  {faq.question}
                </h4>
                <p className="text-gray-600 leading-relaxed pl-9">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-20 text-center">
          <p className="text-gray-500 mb-4">Still have questions?</p>
          <a 
            href="mailto:support@funnelcraft.io" 
            className="inline-flex items-center gap-2 text-indigo-600 font-semibold hover:text-indigo-700 transition-colors"
          >
            Contact our team
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};
