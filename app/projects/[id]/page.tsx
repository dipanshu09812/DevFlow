import { ProjectDetailPage } from '@/components/workspace';
export default async function ProjectDetail({ params }: { params: Promise<{ id: string }> }) { const { id } = await params; return <ProjectDetailPage projectId={id} />; }
