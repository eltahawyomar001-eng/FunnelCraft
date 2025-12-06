import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getCurrentUser, unauthorizedResponse, notFoundResponse, badRequestResponse, serverErrorResponse } from '@/lib/api-utils';

interface RouteParams {
  params: Promise<{ id: string }>;
}

// GET /api/projects/[id] - Get a single project
export async function GET(request: Request, { params }: RouteParams) {
  try {
    const user = await getCurrentUser();
    if (!user?.id) return unauthorizedResponse();

    const { id } = await params;

    const project = await prisma.project.findFirst({
      where: {
        id,
        userId: user.id,
      },
      include: {
        funnelStages: {
          orderBy: { order: 'asc' },
        },
        tasks: {
          orderBy: { createdAt: 'desc' },
        },
      },
    });

    if (!project) {
      return notFoundResponse('Project not found');
    }

    return NextResponse.json(project);
  } catch (error) {
    console.error('Error fetching project:', error);
    return serverErrorResponse();
  }
}

// PATCH /api/projects/[id] - Update a project
export async function PATCH(request: Request, { params }: RouteParams) {
  try {
    const user = await getCurrentUser();
    if (!user?.id) return unauthorizedResponse();

    const { id } = await params;
    const body = await request.json();
    const { name, description, clientName, status, color } = body;

    // Check project exists and belongs to user
    const existingProject = await prisma.project.findFirst({
      where: { id, userId: user.id },
    });

    if (!existingProject) {
      return notFoundResponse('Project not found');
    }

    const project = await prisma.project.update({
      where: { id },
      data: {
        ...(name && { name }),
        ...(description !== undefined && { description }),
        ...(clientName !== undefined && { clientName }),
        ...(status && { status }),
        ...(color && { color }),
      },
      include: {
        funnelStages: {
          orderBy: { order: 'asc' },
        },
        tasks: true,
      },
    });

    return NextResponse.json(project);
  } catch (error) {
    console.error('Error updating project:', error);
    return serverErrorResponse();
  }
}

// DELETE /api/projects/[id] - Delete a project
export async function DELETE(request: Request, { params }: RouteParams) {
  try {
    const user = await getCurrentUser();
    if (!user?.id) return unauthorizedResponse();

    const { id } = await params;

    // Check project exists and belongs to user
    const existingProject = await prisma.project.findFirst({
      where: { id, userId: user.id },
    });

    if (!existingProject) {
      return notFoundResponse('Project not found');
    }

    await prisma.project.delete({
      where: { id },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting project:', error);
    return serverErrorResponse();
  }
}
