// TODO: connect email or form service. Until then, send no email and store nothing.
export function POST() { return Response.json({error:'Not configured'}, {status:501}); }
export function GET() { return Response.json({error:'Not configured'}, {status:501}); }
