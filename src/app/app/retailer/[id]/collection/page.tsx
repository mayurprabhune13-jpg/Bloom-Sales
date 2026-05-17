import CollectionClient from './CollectionClient';

export async function generateStaticParams() {
  return [{ id: 'RET-001' }, { id: 'RET-002' }, { id: '1' }, { id: '2' }];
}

export default function CollectionPage({ params }: { params: { id: string } }) {
  return <CollectionClient retailerId={params.id} />;
}
