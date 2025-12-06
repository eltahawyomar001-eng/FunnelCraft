import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getCurrentUser, unauthorizedResponse, badRequestResponse, serverErrorResponse } from '@/lib/api-utils';

// GET /api/projects - List all projects for current user
export async function GET() {
  try {
    const user = await getCurrentUser();
    if (!user?.id) return unauthorizedResponse();

    const projects = await prisma.project.findMany({
      where: { userId: user.id },
      include: {
        funnelStages: {
          orderBy: { order: 'asc' },
        },
        tasks: true,
      },
      orderBy: { updatedAt: 'desc' },
    });

    return NextResponse.json(projects);
  } catch (error) {
    console.error('Error fetching projects:', error);
    return serverErrorResponse();
  }
}

// POST /api/projects - Create a new project
export async function POST(request: Request) {
  try {
    const user = await getCurrentUser();
    if (!user?.id) return unauthorizedResponse();

    const body = await request.json();
    const { name, description, clientName, color } = body;

    if (!name) {
      return badRequestResponse('Project name is required');
    }

    const project = await prisma.project.create({
      data: {
        name,
        description,
        clientName,
        color: color || 'indigo',
        userId: user.id,
        // Create default funnel stages
        funnelStages: {
          create: [
            { name: 'Awareness', order: 0, visitors: 0, conversions: 0, color: 'blue' },
            { name: 'Interest', order: 1, visitors: 0, conversions: 0, color: 'indigo' },
            { name: 'Consideration', order: 2, visitors: 0, conversions: 0, color: 'violet' },
            { name: 'Intent', order: 3, visitors: 0, conversions: 0, color: 'purple' },
            { name: 'Conversion', order: 4, visitors: 0, conversions: 0, color: 'green' },
          ],
        },
      },
      include: {
        funnelStages: {
          orderBy: { order: 'asc' },
        },
        tasks: true,
      },
    });

    return NextResponse.json(project, { status: 201 });
  } catch (error) {
    console.error('Error creating project:', error);
    return serverErrorResponse();
  }
}
