// Only public document reads are forwarded. No legacy admin or write endpoints are proxied.
export async function GET(_request: Request, {params}: {params:Promise<{kind:string;filename:string}>}) {
  const {kind,filename}=await params;
  if (!['showpdf','showposter'].includes(kind) || !/^[\p{L}\p{N} _().-]+\.pdf$/iu.test(filename) || filename.includes('..')) return new Response('Document not found.',{status:404});
  const backend=process.env.BACKEND_URL;
  if (!backend) return new Response('Document unavailable. Please contact agrosym2026@gmail.com for a copy.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8','Cache-Control':'no-store'}});
  try {
    const upstream=await fetch(`${backend.replace(/\/$/,'')}/article/${kind}/${encodeURIComponent(filename)}`,{signal:AbortSignal.timeout(10000),redirect:'error',cache:'no-store'});
    if (!upstream.ok || !upstream.headers.get('content-type')?.includes('application/pdf')) return new Response('Document not found.',{status:404});
    return new Response(upstream.body,{headers:{'Content-Type':'application/pdf','Content-Disposition':`inline; filename*=UTF-8''${encodeURIComponent(filename)}`,'X-Content-Type-Options':'nosniff','Cache-Control':'public, max-age=300'}});
  } catch {return new Response('Document temporarily unavailable. Please contact agrosym2026@gmail.com.',{status:503,headers:{'Cache-Control':'no-store'}});}
}
