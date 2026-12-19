import 'server-only';
import { NextResponse } from 'next/server';

const MAX_BODY = 16_384;

export const ok = (body: unknown, status = 200) =>
  NextResponse.json(body, { status, headers: { 'Cache-Control': 'no-store' } });
export const fail = (status: number, error: string, extra: object = {}) => ok({ error, ...extra }, status);

/**
 * Reads a JSON body, or returns undefined when it is not acceptable. Insisting on the JSON
 * content type also stops other websites from posting here with a plain HTML form.
 */
export async function readJson(request: Request): Promise<unknown> {
  if (!request.headers.get('content-type')?.startsWith('application/json')) return undefined;
  const raw = await request.text();
  if (raw.length > MAX_BODY) return undefined;
  try {
    return JSON.parse(raw);
  } catch {
    return undefined;
  }
}

/** Logs an unexpected error under a marker that infra/template.yaml raises an alarm on. */
export function unexpected(where: string, e: unknown) {
  console.error('REQUEST_FAILED', where, e);
  return fail(500, 'Something went wrong. Please try again.');
}
