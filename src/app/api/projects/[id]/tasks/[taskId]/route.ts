import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getCurrentUser, unauthorizedResponse, notFoundResponse, serverErrorResponse } from '@/lib/api-utils';

interface RouteParams {
  params: Promise<{ id: string; taskId: string }>;
}

// Helper to verify project ownership
async function verifyProjectOwnership(projectId: string, userId: string) {
  const project = await prisma.project.findFirst({
    where: { id: projectId, userId },
  });
  return project;
}

// PATCH /api/projects/[id]/tasks/[taskId] - Update a task
export async function PATCH(request: Request, { params }: RouteParams) {
  try {
    const user = await getCurrentUser();
    if (!user?.id) return unauthorizedResponse();

    const { id: projectId, taskId } = await params;
    const body = await request.json();
    const { title, description, status, priority, dueDate } = body;

    const project = await verifyProjectOwnership(projectId, user.id);
    if (!project) return notFoundResponse('Project not found');

    const task = await prisma.task.findFirst({
      where: { id: taskId, projectId },
    });

    if (!task) return notFoundResponse('Task not found');

    const updatedTask = await prisma.task.update({
      where: { id: taskId },
      data: {
        ...(title && { title }),
        ...(description !== undefined && { description }),
        ...(status && { status }),
        ...(priority && { priority }),
        ...(dueDate !== undefined && { dueDate: dueDate ? new Date(dueDate) : null }),
      },
    });

    return NextResponse.json(updatedTask);
  } catch (error) {
    console.error('Error updating task:', error);
    return serverErrorResponse();
  }
}

// DELETE /api/projects/[id]/tasks/[taskId] - Delete a task
export async function DELETE(request: Request, { params }: RouteParams) {
  try {
    const user = await getCurrentUser();
    if (!user?.id) return unauthorizedResponse();

    const { id: projectId, taskId } = await params;

    const project = await verifyProjectOwnership(projectId, user.id);
    if (!project) return notFoundResponse('Project not found');

    const task = await prisma.task.findFirst({
      where: { id: taskId, projectId },
    });

    if (!task) return notFoundResponse('Task not found');

    await prisma.task.delete({
      where: { id: taskId },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting task:', error);
    return serverErrorResponse();
  }
}
