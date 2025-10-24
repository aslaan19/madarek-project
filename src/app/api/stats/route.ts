import { NextResponse } from 'next/server';
import { prisma } from '../../../../lib/prisma';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const period = searchParams.get('period') || 'today';
    
    const now = new Date();
    let startDate = new Date();
    
    if (period === 'today') {
      startDate.setHours(0, 0, 0, 0);
    } else if (period === 'week') {
      startDate.setDate(now.getDate() - 7);
    } else if (period === 'month') {
      startDate.setMonth(now.getMonth() - 1);
    } else if (period === 'year') {
      startDate.setFullYear(now.getFullYear() - 1);
    }
    
    const sessions = await prisma.readingSession.findMany({
      where: {
        date: { gte: startDate }
      },
      include: { member: true }
    });
    
    const totalSeconds = sessions.reduce((acc, s) => 
      acc + (s.hours * 3600 + s.minutes * 60 + s.seconds), 0
    );
    
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    
    const booksCompleted = sessions.filter(s => s.bookCompleted).length;
    
    const memberStats: { [key: string]: number } = {};
    sessions.forEach(s => {
      const key = s.member.name;
      if (!memberStats[key]) memberStats[key] = 0;
      memberStats[key] += s.hours * 3600 + s.minutes * 60 + s.seconds;
    });
    
    const topReaders = Object.entries(memberStats)
      .map(([name, secs]) => ({
        name,
        hours: Math.floor(secs / 3600),
        minutes: Math.floor((secs % 3600) / 60),
        totalMinutes: Math.floor(secs / 60)
      }))
      .sort((a, b) => b.totalMinutes - a.totalMinutes)
      .slice(0, 10);
    
    return NextResponse.json({
      hours,
      minutes,
      seconds,
      booksCompleted,
      topReaders
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Failed to fetch stats' }, { status: 500 });
  }
}