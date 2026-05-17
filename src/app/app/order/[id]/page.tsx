import OrderClient from './OrderClient';

export async function generateStaticParams() {
  return [{ id: 'RET-001' }, { id: 'RET-002' }, { id: '1' }, { id: '2' }];
}

export default function OrderPage({ params }: { params: { id: string } }) {
  return <OrderClient retailerId={params.id} />;
}
