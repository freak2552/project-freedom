import { NextResponse } from 'next/server';
import mongoose from 'mongoose';
import { z } from 'zod';
import { connectDB } from '@/lib/db';
import { getCurrentUserId } from '@/lib/auth-bridge';
import { buildDescription, parseDayKey, toJourneyDto } from '@/lib/journey-dates';
import { Journey } from '@/models/Journey';

const patchSchema = z.object({
  completed: z.boolean(),
  completedOn: z.string().optional(),
});

// The actual end day. Uses the user's own calendar day when the browser sends it.
function completionDay(key: string | undefined): Date {
  const parsed = key ? parseDayKey(key) : null;
  if (parsed) return parsed;
  const now = new Date();
  return new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
}

// PATCH /api/journeys/:id: marks a journey done, or undoes it. Body { completed, completedOn? }
export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const userId = await getCurrentUserId();
  if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { id } = await params;
  if (!mongoose.isValidObjectId(id)) return NextResponse.json({ error: 'Invalid journey' }, { status: 400 });

  const parsed = patchSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message ?? 'Invalid request' }, { status: 400 });
  }

  try {
    await connectDB();
    // lean(): read the stored fields as they are, so older journeys keep their note.
    const journey = await Journey.findOne({ _id: id, userId }).lean();
    if (!journey) return NextResponse.json({ error: 'Journey not found' }, { status: 404 });

    // Only Target journeys can be marked done.
    if (journey.type !== 'target') {
      return NextResponse.json({ error: 'Only Target journeys can be marked done.' }, { status: 400 });
    }

    const note = journey.note ?? journey.description ?? '';
    const startDate = new Date(journey.startDate ?? journey.createdAt ?? new Date());
    const targetEndDate = journey.targetEndDate ? new Date(journey.targetEndDate) : null;
    const completedAt = parsed.data.completed ? completionDay(parsed.data.completedOn) : null;
    const description = buildDescription({ type: journey.type, startDate, targetEndDate, completedAt });

    await Journey.updateOne({ _id: id, userId }, { $set: { note, description, completedAt } });
    return NextResponse.json({
      journey: toJourneyDto({ ...journey, note, description, completedAt }),
    });
  } catch (err) {
    console.error('PATCH /api/journeys/[id] failed', err);
    return NextResponse.json({ error: 'Could not update the journey.' }, { status: 500 });
  }
}

// DELETE /api/journeys/:id: removes the journey and all its entries.
export async function DELETE(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const userId = await getCurrentUserId();
  if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { id } = await params;
  if (!mongoose.isValidObjectId(id)) return NextResponse.json({ error: 'Invalid journey' }, { status: 400 });

  try {
    await connectDB();
    const result = await Journey.deleteOne({ _id: id, userId });
    if (result.deletedCount === 0) return NextResponse.json({ error: 'Journey not found' }, { status: 404 });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('DELETE /api/journeys/[id] failed', err);
    return NextResponse.json({ error: 'Could not delete the journey.' }, { status: 500 });
  }
}
