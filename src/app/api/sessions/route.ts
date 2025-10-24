import { NextResponse } from 'next/server';
import { prisma } from '../../../../lib/prisma';

export async function GET() {
  try {
    const sessions = await prisma.readingSession.findMany({
      include: { member: true },
      orderBy: { date: 'desc' }
    });
    return NextResponse.json(sessions);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch sessions' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const { memberName, date, hours, minutes, seconds, bookCompleted } = await request.json();
    
    let member = await prisma.member.findUnique({
      where: { name: memberName }
    });
    
    if (!member) {
      member = await prisma.member.create({
        data: { name: memberName }
      });
    }
    
    const session = await prisma.readingSession.create({
      data: {
        memberId: member.id,
        date: new Date(date),
        hours,
        minutes,
        seconds,
        bookCompleted
      },
      include: { member: true }
    });
    
    return NextResponse.json(session);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Failed to create session' }, { status: 500 });
  }
}