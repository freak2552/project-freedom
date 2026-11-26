import { NextResponse } from 'next/server';
import { z } from 'zod';
import { connectDB } from '@/lib/db';
import { getCurrentUserId } from '@/lib/auth-bridge';
import { buildDescription, parseDayKey, toJourneyDto } from '@/lib/journey-dates';
import { Journey, JOURNEY_TYPE_IDS } from '@/models/Journey';

const createSchema = z
  .object({
    name: z.string().trim().min(1, 'Enter a journey name.').max(60, 'Name is too long.'),
    note: z.string().trim().max(200, 'Note is too long.').default(''),
    type: z.enum(JOURNEY_TYPE_IDS).default('general'),
    startDate: z.string().refine((s) => parseDayKey(s) !== null, 'Pick a valid start date.'),
    endDate: z.string().optional(),
  })
  .superRefine((v, ctx) => {
    if (v.type !== 'target') return;
    if (!v.endDate || parseDayKey(v.endDate) === null) {
      ctx.addIssue({ code: 'custom', message: 'Pick an end date.', path: ['endDate'] });
    } else if (v.endDate < v.startDate) {
      ctx.addIssue({ code: 'custom', message: 'End date cannot be before the start date.', path: ['endDate'] });
    }
  });

// GET /api/journeys: all journeys for the user, newest first.
export async function GET() {
  const userId = await getCurrentUserId();
  if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  try {
    await connectDB();
    const journeys = await Journey.find({ userId }).sort({ createdAt: -1 }).lean();
    return NextResponse.json({ journeys: journeys.map((j) => toJourneyDto(j)) });
  } catch (err) {
    console.error('GET /api/journeys failed', err);
    return NextResponse.json({ error: 'Could not load journeys.' }, { status: 500 });
  }
}

// POST /api/journeys: body { name, note?, type?, startDate (YYYY-MM-DD), endDate? (Target only) }
export async function POST(request: Request) {
  const userId = await getCurrentUserId();
  if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const parsed = createSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message ?? 'Invalid request' }, { status: 400 });
  }

  const { name, note, type, startDate: startKey, endDate } = parsed.data;
  const startDate = parseDayKey(startKey);
  const targetEndDate = type === 'target' && endDate ? parseDayKey(endDate) : null;
  if (!startDate || (type === 'target' && !targetEndDate)) {
    return NextResponse.json({ error: 'Pick a valid date.' }, { status: 400 });
  }

  try {
    await connectDB();
    const description = buildDescription({ type, startDate, targetEndDate, completedAt: null });
    const journey = await Journey.create({
      userId,
      name,
      note,
      type,
      startDate,
      targetEndDate,
      description,
      entries: [],
    });
    return NextResponse.json({ journey: toJourneyDto(journey.toObject()) }, { status: 201 });
  } catch (err) {
    console.error('POST /api/journeys failed', err);
    return NextResponse.json({ error: 'Could not create the journey.' }, { status: 500 });
  }
}
