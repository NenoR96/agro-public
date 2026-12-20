import type { MetadataRoute } from 'next';
import { siteUrl } from '@/lib/metadata';
export default function robots(): MetadataRoute.Robots {
  return process.env.SITE_INDEXABLE === 'true'
    ? {rules:{userAgent:'*',allow:'/',disallow:['/api/','/admin/']},sitemap:`${siteUrl()}/sitemap.xml`}
    : {rules:{userAgent:'*',disallow:'/'}};
}
