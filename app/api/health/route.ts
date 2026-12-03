export async function GET() {
  return Response.json({ ok: true, service: 'devflow', timestamp: new Date().toISOString() });
}
