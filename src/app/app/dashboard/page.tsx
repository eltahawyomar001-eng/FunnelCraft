import React from 'react';
import Link from 'next/link';
import { auth } from '@/lib/auth';
import prisma from '@/lib/prisma';
import { redirect } from 'next/navigation';
import type { Project, FunnelStage, Task } from '@prisma/client';

type ProjectWithRelations = Project & {
  funnelStages: FunnelStage[];
  tasks: Task[];
};

type TaskWithProject = Task & { projectName: string };

export default async function DashboardPage() {
  const session = await auth();
  if (!session?.user?.id) {
    redirect('/login');
  }

  // Fetch real data
  const projects: ProjectWithRelations[] = await prisma.project.findMany({
    where: { userId: session.user.id },
    include: {
      funnelStages: { orderBy: { order: 'asc' } },
      tasks: { orderBy: { createdAt: 'desc' } },
    },
    orderBy: { updatedAt: 'desc' },
  });

  const totalProjects = projects.length;
  const activeProjects = projects.filter((p: ProjectWithRelations) => p.status === 'active').length;
  
  // Calculate total conversions (sum of last stage conversions)
  const totalConversions = projects.reduce((sum: number, p: ProjectWithRelations) => {
    const lastStage = p.funnelStages[p.funnelStages.length - 1];
    return sum + (lastStage?.conversions || 0);
  }, 0);

  // Get all tasks
  const allTasks: TaskWithProject[] = projects.flatMap((p: ProjectWithRelations) => 
    p.tasks.map((t: Task) => ({ ...t, projectName: p.name }))
  );
  const pendingTasks = allTasks.filter((t: TaskWithProject) => t.status !== 'completed');
  const upcomingTasks = pendingTasks.slice(0, 5);

  const metrics = [
    {
      name: 'Total Projects',
      value: totalProjects.toString(),
      change: `${activeProjects} active`,
      trend: 'up' as const,
      color: 'indigo',
    },
    {
      name: 'Total Conversions',
      value: totalConversions.toString(),
      change: 'across all funnels',
      trend: 'up' as const,
      color: 'emerald',
    },
    {
      name: 'Funnel Stages',
      value: projects.reduce((sum: number, p: ProjectWithRelations) => sum + p.funnelStages.length, 0).toString(),
      change: 'total stages',
      trend: 'neutral' as const,
      color: 'violet',
    },
    {
      name: 'Pending Tasks',
      value: pendingTasks.length.toString(),
      change: `${allTasks.filter((t: TaskWithProject) => t.status === 'completed').length} completed`,
      trend: 'neutral' as const,
      color: 'amber',
    },
  ];

  const recentProjects = projects.slice(0, 3).map((p: ProjectWithRelations) => ({
    id: p.id,
    name: p.name,
    client: p.clientName || 'No client',
    status: p.status,
    stages: p.funnelStages.length,
    tasks: p.tasks.length,
    progress: p.funnelStages.length > 0 
      ? Math.round((p.funnelStages.filter((s: FunnelStage) => s.visitors > 0).length / p.funnelStages.length) * 100)
      : 0,
  }));

  const getColorClasses = (color: string) => {
    const colors: Record<string, { bg: string; text: string; light: string }> = {
      indigo: { bg: 'bg-indigo-600', text: 'text-indigo-600', light: 'bg-indigo-50' },
      emerald: { bg: 'bg-emerald-600', text: 'text-emerald-600', light: 'bg-emerald-50' },
      violet: { bg: 'bg-violet-600', text: 'text-violet-600', light: 'bg-violet-50' },
      amber: { bg: 'bg-amber-600', text: 'text-amber-600', light: 'bg-amber-50' },
    };
    return colors[color] || colors.indigo;
  };

  const userName = session.user.name?.split(' ')[0] || 'there';

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
            Welcome back, {userName}
          </h1>
          <p className="mt-1 text-gray-500">
            Here&apos;s what&apos;s happening with your projects today.
          </p>
        </div>
        <Link
          href="/app/projects/new"
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-indigo-600 text-white text-sm font-semibold rounded-xl hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-600/20 hover:shadow-xl hover:shadow-indigo-600/30 hover:-translate-y-0.5"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          New Project
        </Link>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        {metrics.map((metric) => {
          const colors = getColorClasses(metric.color);
          return (
            <div
              key={metric.name}
              className="relative bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md hover:border-gray-200 transition-all group"
            >
              <div className={`absolute top-0 left-0 w-full h-1 ${colors.bg} rounded-t-2xl opacity-80`} />
              <div className="flex items-start justify-between">
                <div className="space-y-3">
                  <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">
                    {metric.name}
                  </p>
                  <p className="text-3xl font-bold text-gray-900">{metric.value}</p>
                  <p className={`text-sm font-medium ${metric.trend === 'up' ? 'text-emerald-600' : 'text-gray-500'}`}>
                    {metric.trend === 'up' && (
                      <span className="inline-flex items-center">
                        <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M5.293 9.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L11 7.414V15a1 1 0 11-2 0V7.414L6.707 9.707a1 1 0 01-1.414 0z" clipRule="evenodd" />
                        </svg>
                      </span>
                    )}
                    {metric.change}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-5 gap-6">
        {/* Upcoming Tasks - Takes 3 columns */}
        <div className="lg:col-span-3 bg-white rounded-2xl shadow-sm border border-gray-100">
          <div className="p-6 border-b border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold text-gray-900">Upcoming Tasks</h2>
                <p className="text-sm text-gray-500 mt-0.5">Your tasks for the next few days</p>
              </div>
              <Link 
                href="/app/projects" 
                className="text-sm font-medium text-indigo-600 hover:text-indigo-700 transition-colors"
              >
                View all →
              </Link>
            </div>
          </div>
          <div className="divide-y divide-gray-100">
            {upcomingTasks.length === 0 ? (
              <div className="p-8 text-center">
                <p className="text-gray-500">No pending tasks</p>
                <p className="text-sm text-gray-400 mt-1">Create a project to get started</p>
              </div>
            ) : (
              upcomingTasks.map((task: TaskWithProject) => (
                <div 
                  key={task.id} 
                  className="p-4 hover:bg-gray-50/50 transition-colors cursor-pointer group"
                >
                  <div className="flex items-start gap-4">
                    <div className="pt-0.5">
                      <div className={`w-5 h-5 rounded-md border-2 ${task.status === 'done' ? 'bg-indigo-500 border-indigo-500' : 'border-gray-300'} group-hover:border-indigo-500 transition-colors`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 group-hover:text-indigo-600 transition-colors">
                        {task.title}
                      </p>
                      <p className="text-sm text-gray-500 mt-0.5">{task.projectName}</p>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ${
                        task.priority === 'high' 
                          ? 'bg-red-50 text-red-700' 
                          : task.priority === 'medium' 
                          ? 'bg-amber-50 text-amber-700' 
                          : 'bg-gray-100 text-gray-600'
                      }`}>
                        {task.priority}
                      </span>
                      <span className="text-xs text-gray-400 font-medium">
                        {task.dueDate ? new Date(task.dueDate).toLocaleDateString() : 'No due date'}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Recent Projects - Takes 2 columns */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100">
          <div className="p-6 border-b border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold text-gray-900">Recent Projects</h2>
                <p className="text-sm text-gray-500 mt-0.5">Your active client work</p>
              </div>
              <Link 
                href="/app/projects" 
                className="text-sm font-medium text-indigo-600 hover:text-indigo-700 transition-colors"
              >
                View all →
              </Link>
            </div>
          </div>
          <div className="divide-y divide-gray-100">
            {recentProjects.length === 0 ? (
              <div className="p-8 text-center">
                <p className="text-gray-500">No projects yet</p>
                <Link href="/app/projects/new" className="text-sm text-indigo-600 hover:text-indigo-700 mt-1 inline-block">
                  Create your first project →
                </Link>
              </div>
            ) : (
              recentProjects.map((project) => (
                <Link
                  key={project.id}
                  href={`/app/projects/${project.id}`}
                  className="block p-4 hover:bg-gray-50/50 transition-colors group"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-gray-900 group-hover:text-indigo-600 transition-colors truncate">
                        {project.name}
                      </p>
                      <p className="text-sm text-gray-500 truncate">{project.client}</p>
                    </div>
                    <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700">
                      {project.status}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="text-gray-600">{project.stages} stages</span>
                  <span className="font-semibold text-indigo-600">{project.tasks} tasks</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-1.5">
                  <div 
                    className="bg-indigo-600 h-1.5 rounded-full transition-all" 
                    style={{ width: `${project.progress}%` }}
                  />
                </div>
              </Link>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">Quick Actions</h2>
            <p className="text-sm text-gray-500 mt-0.5">Shortcuts to common tasks</p>
          </div>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { title: 'New Project', desc: 'Start tracking a client', icon: 'M12 4v16m8-8H4', color: 'indigo', href: '/app/projects/new' },
            { title: 'View Analytics', desc: 'Check performance', icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z', color: 'violet', href: '/app/analytics' },
            { title: 'Upgrade Plan', desc: 'Unlock more features', icon: 'M13 10V3L4 14h7v7l9-11h-7z', color: 'amber', href: '/app/settings' },
            { title: 'Export Report', desc: 'Download PDF summary', icon: 'M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z', color: 'emerald', href: '#' },
          ].map((action) => {
            const colorClasses: Record<string, { bg: string; icon: string; hover: string }> = {
              indigo: { bg: 'bg-indigo-50', icon: 'text-indigo-600', hover: 'hover:bg-indigo-100 hover:border-indigo-200' },
              violet: { bg: 'bg-violet-50', icon: 'text-violet-600', hover: 'hover:bg-violet-100 hover:border-violet-200' },
              amber: { bg: 'bg-amber-50', icon: 'text-amber-600', hover: 'hover:bg-amber-100 hover:border-amber-200' },
              emerald: { bg: 'bg-emerald-50', icon: 'text-emerald-600', hover: 'hover:bg-emerald-100 hover:border-emerald-200' },
            };
            const colors = colorClasses[action.color];
            return (
              <Link
                key={action.title}
                href={action.href}
                className={`flex items-center gap-4 p-4 bg-gray-50 border border-gray-100 rounded-xl transition-all group ${colors.hover}`}
              >
                <div className={`w-10 h-10 ${colors.bg} rounded-lg flex items-center justify-center`}>
                  <svg className={`w-5 h-5 ${colors.icon}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={action.icon} />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">{action.title}</p>
                  <p className="text-xs text-gray-500">{action.desc}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
