import { auth } from '@/lib/auth';
import prisma from '@/lib/prisma';
import { redirect } from 'next/navigation';
import { ProjectsClient } from './ProjectsClient';
import type { Project, FunnelStage, Task } from '@prisma/client';

type ProjectWithRelations = Project & {
  funnelStages: FunnelStage[];
  tasks: Task[];
};

export default async function ProjectsPage() {
  const session = await auth();
  if (!session?.user?.id) {
    redirect('/login');
  }

  const projects: ProjectWithRelations[] = await prisma.project.findMany({
    where: { userId: session.user.id },
    include: {
      funnelStages: { orderBy: { order: 'asc' } },
      tasks: true,
    },
    orderBy: { updatedAt: 'desc' },
  });

  const projectsData = projects.map((p: ProjectWithRelations) => ({
    id: p.id,
    name: p.name,
    client: p.clientName || 'No client',
    status: p.status as 'active' | 'completed' | 'paused',
    stages: p.funnelStages.length,
    tasks: p.tasks.length,
    lastUpdated: getRelativeTime(p.updatedAt),
    color: p.color,
  }));

  const stats = {
    total: projects.length,
    active: projects.filter((p: ProjectWithRelations) => p.status === 'active').length,
    completed: projects.filter((p: ProjectWithRelations) => p.status === 'completed').length,
    paused: projects.filter((p: ProjectWithRelations) => p.status === 'paused').length,
  };

  return <ProjectsClient projects={projectsData} stats={stats} />;
}

function getRelativeTime(date: Date): string {
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return 'just now';
  if (diffMins < 60) return `${diffMins} min ago`;
  if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
  if (diffDays < 7) return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
  return date.toLocaleDateString();
}
