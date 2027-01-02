import { NextResponse } from 'next/server'

/** 500 with the thrown error's message, for a route's catch-all. */
export function serverError(error: unknown) {
  return NextResponse.json(
    { error: error instanceof Error ? error.message : 'Unknown error' },
    { status: 500 },
  )
}
