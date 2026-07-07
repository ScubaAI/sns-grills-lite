import { NextStudio } from 'next-sanity/studio';
import config from '../../../sanity/sanity.config';

export const dynamic = 'force-static';
export const revalidate = 3600;

export default function StudioPage() {
  return <NextStudio config={config} />;
}