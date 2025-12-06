import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getCurrentUser, unauthorizedResponse, notFoundResponse, badRequestResponse, serverErrorResponse } from '@/lib/api-utils';

interface RouteParams {
  params: Promise<{ id: string; stageId: string }>;
}

// Helper to verify project ownership
async function verifyProjectOwnership(projectId: string, userId: string) {
  const project = await prisma.project.findFirst({
    where: { id: projectId, userId },
  });
  return project;
}

// PATCH /api/projects/[id]/stages/[stageId] - Update a single stage
export async function PATCH(request: Request, { params }: RouteParams) {
  try {
    const user = await getCurrentUser();
    if (!user?.id) return unauthorizedResponse();

    const { id: projectId, stageId } = await params;
    const body = await request.json();
    const { name, value, color, order } = body;

    const project = await verifyProjectOwnership(projectId, user.id);
    if (!project) return notFoundResponse('Project not found');

    const stage = await prisma.funnelStage.findFirst({
      where: { id: stageId, projectId },
    });

    if (!stage) return notFoundResponse('Stage not found');

    const updatedStage = await prisma.funnelStage.update({
      where: { id: stageId },
      data: {
        ...(name && { name }),
        ...(value !== undefined && { value }),
        ...(color && { color }),
        ...(order !== undefined && { order }),
      },
    });

    return NextResponse.json(updatedStage);
  } catch (error) {
    console.error('Error updating stage:', error);
    return serverErrorResponse();
  }
}

// DELETE /api/projects/[id]/stages/[stageId] - Delete a stage
export async function DELETE(request: Request, { params }: RouteParams) {
  try {
    const user = await getCurrentUser();
    if (!user?.id) return unauthorizedResponse();

    const { id: projectId, stageId } = await params;

    const project = await verifyProjectOwnership(projectId, user.id);
    if (!project) return notFoundResponse('Project not found');

    const stage = await prisma.funnelStage.findFirst({
      where: { id: stageId, projectId },
    });

    if (!stage) return notFoundResponse('Stage not found');

    await prisma.funnelStage.delete({
      where: { id: stageId },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting stage:', error);
    return serverErrorResponse();
  }
}
