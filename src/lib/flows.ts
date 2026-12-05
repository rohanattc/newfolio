// The tiny system sketch shown on each project's cover. Each step is a box; arrows join them.
// Only parts each write-up already describes.
export const FLOWS: Record<string, string[]> = {
  aegis: ['cameras', 'detectors', 'events', 'alerts'],
  authscale: ['client', 'ALB', 'EC2 x3', 'RDS + Redis'],
  xchangecenter: ['client', 'EC2 in VPC', 'S3'],
  stoxarena: ['candles', 'indicators', 'model', 'Lighter'],
}
