import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getCurrentUser, unauthorizedResponse, notFoundResponse, badRequestResponse, serverErrorResponse } from '@/lib/api-utils';

interface RouteParams {
  params: Promise<{ id: string }>;
}

// Helper to verify project ownership
async function verifyProjectOwnership(projectId: string, userId: string) {
  const project = await prisma.project.findFirst({
    where: { id: projectId, userId },
  });
  return project;
}

// GET /api/projects/[id]/tasks - Get all tasks for a project
export async function GET(request: Request, { params }: RouteParams) {
  try {
    const user = await getCurrentUser();
    if (!user?.id) return unauthorizedResponse();

    const { id: projectId } = await params;

    const project = await verifyProjectOwnership(projectId, user.id);
    if (!project) return notFoundResponse('Project not found');

    const tasks = await prisma.task.findMany({
      where: { projectId },
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json(tasks);
  } catch (error) {
    console.error('Error fetching tasks:', error);
    return serverErrorResponse();
  }
}

// POST /api/projects/[id]/tasks - Create a new task
export async function POST(request: Request, { params }: RouteParams) {
  try {
    const user = await getCurrentUser();
    if (!user?.id) return unauthorizedResponse();

    const { id: projectId } = await params;
    const body = await request.json();
    const { title, description, status, priority, dueDate } = body;

    if (!title) {
      return badRequestResponse('Task title is required');
    }

    const project = await verifyProjectOwnership(projectId, user.id);
    if (!project) return notFoundResponse('Project not found');

    const task = await prisma.task.create({
      data: {
        title,
        description,
        status: status || 'todo',
        priority: priority || 'medium',
        dueDate: dueDate ? new Date(dueDate) : null,
        projectId,
      },
    });

    return NextResponse.json(task, { status: 201 });
  } catch (error) {
    console.error('Error creating task:', error);
    return serverErrorResponse();
  }
}
