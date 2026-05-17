import ImageCaptureClient from './ImageCaptureClient';

export async function generateStaticParams() {
  return [{ id: 'RET-001' }, { id: 'RET-002' }, { id: '1' }, { id: '2' }];
}

export default function ImageCapturePage({ params }: { params: { id: string } }) {
  return <ImageCaptureClient retailerId={params.id} />;
}
