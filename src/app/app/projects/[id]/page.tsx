import { auth } from '@/lib/auth';
import prisma from '@/lib/prisma';
import { redirect, notFound } from 'next/navigation';
import { ProjectDetailClient } from './ProjectDetailClient';
import type { Project, FunnelStage, Task } from '@prisma/client';

type ProjectWithRelations = Project & {
  funnelStages: FunnelStage[];
  tasks: Task[];
};

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const session = await auth();
  if (!session?.user?.id) {
    redirect('/login');
  }

  const { id } = await params;

  const project: ProjectWithRelations | null = await prisma.project.findFirst({
    where: { 
      id,
      userId: session.user.id,
    },
    include: {
      funnelStages: { orderBy: { order: 'asc' } },
      tasks: { orderBy: { createdAt: 'desc' } },
    },
  });

  if (!project) {
    notFound();
  }

  const projectData = {
    id: project.id,
    name: project.name,
    client: project.clientName || 'No client',
    status: project.status as 'active' | 'completed' | 'paused',
    description: project.description || '',
    color: project.color,
    createdAt: project.createdAt.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric' 
    }),
    updatedAt: project.updatedAt.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric' 
    }),
  };

  const stagesData = project.funnelStages.map((stage: FunnelStage, index: number) => ({
    id: stage.id,
    name: stage.name,
    visitors: stage.visitors,
    conversions: stage.conversions,
    rate: stage.visitors > 0 ? ((stage.conversions / stage.visitors) * 100).toFixed(1) : '0',
    order: stage.order,
    color: getStageColor(index),
  }));

  const tasksData = project.tasks.map((task: Task) => ({
    id: task.id,
    title: task.title,
    description: task.description || '',
    status: task.status as 'pending' | 'in-progress' | 'completed',
    priority: task.priority as 'low' | 'medium' | 'high',
    dueDate: task.dueDate 
      ? task.dueDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
      : null,
  }));

  return (
    <ProjectDetailClient 
      project={projectData} 
      stages={stagesData} 
      tasks={tasksData} 
    />
  );
}

function getStageColor(index: number): string {
  const colors = ['indigo', 'violet', 'blue', 'emerald', 'amber', 'rose'];
  return colors[index % colors.length];
}
