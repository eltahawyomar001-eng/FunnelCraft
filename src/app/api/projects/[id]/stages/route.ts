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

// GET /api/projects/[id]/stages - Get all funnel stages for a project
export async function GET(request: Request, { params }: RouteParams) {
  try {
    const user = await getCurrentUser();
    if (!user?.id) return unauthorizedResponse();

    const { id: projectId } = await params;

    const project = await verifyProjectOwnership(projectId, user.id);
    if (!project) return notFoundResponse('Project not found');

    const stages = await prisma.funnelStage.findMany({
      where: { projectId },
      orderBy: { order: 'asc' },
    });

    return NextResponse.json(stages);
  } catch (error) {
    console.error('Error fetching stages:', error);
    return serverErrorResponse();
  }
}

// POST /api/projects/[id]/stages - Create a new funnel stage
export async function POST(request: Request, { params }: RouteParams) {
  try {
    const user = await getCurrentUser();
    if (!user?.id) return unauthorizedResponse();

    const { id: projectId } = await params;
    const body = await request.json();
    const { name, color } = body;

    if (!name) {
      return badRequestResponse('Stage name is required');
    }

    const project = await verifyProjectOwnership(projectId, user.id);
    if (!project) return notFoundResponse('Project not found');

    // Get the highest order to append new stage at the end
    const lastStage = await prisma.funnelStage.findFirst({
      where: { projectId },
      orderBy: { order: 'desc' },
    });

    const stage = await prisma.funnelStage.create({
      data: {
        name,
        color: color || 'gray',
        order: (lastStage?.order ?? -1) + 1,
        visitors: 0,
        conversions: 0,
        projectId,
      },
    });

    return NextResponse.json(stage, { status: 201 });
  } catch (error) {
    console.error('Error creating stage:', error);
    return serverErrorResponse();
  }
}

// PATCH /api/projects/[id]/stages - Update stage values (bulk update)
export async function PATCH(request: Request, { params }: RouteParams) {
  try {
    const user = await getCurrentUser();
    if (!user?.id) return unauthorizedResponse();

    const { id: projectId } = await params;
    const body = await request.json();
    const { stages } = body; // Array of { id, visitors, conversions, name?, color?, order? }

    if (!stages || !Array.isArray(stages)) {
      return badRequestResponse('Stages array is required');
    }

    const project = await verifyProjectOwnership(projectId, user.id);
    if (!project) return notFoundResponse('Project not found');

    // Update each stage
    const updatePromises = stages.map((stage: { id: string; visitors?: number; conversions?: number; name?: string; color?: string; order?: number }) =>
      prisma.funnelStage.update({
        where: { id: stage.id },
        data: {
          ...(stage.visitors !== undefined && { visitors: stage.visitors }),
          ...(stage.conversions !== undefined && { conversions: stage.conversions }),
          ...(stage.name && { name: stage.name }),
          ...(stage.color && { color: stage.color }),
          ...(stage.order !== undefined && { order: stage.order }),
        },
      })
    );

    await Promise.all(updatePromises);

    // Return updated stages
    const updatedStages = await prisma.funnelStage.findMany({
      where: { projectId },
      orderBy: { order: 'asc' },
    });

    return NextResponse.json(updatedStages);
  } catch (error) {
    console.error('Error updating stages:', error);
    return serverErrorResponse();
  }
}
