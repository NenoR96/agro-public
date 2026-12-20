export async function POST() {
  return Response.json({code:'REGISTRATION_UNAVAILABLE',message:'Registration is not enabled.'},{status:503,headers:{'Cache-Control':'no-store'}});
}
