import RetailerVisitClient from './RetailerVisitClient';

export async function generateStaticParams() {
  return [{ id: 'RET-001' }, { id: 'RET-002' }, { id: '1' }, { id: '2' }];
}

export default function RetailerVisitPage({ params }: { params: { id: string } }) {
  return <RetailerVisitClient retailerId={params.id} />;
}
