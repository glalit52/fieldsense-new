export default function BrandMark({ size, className }: { size: number; className?: string }) {
  return <img src="/fieldsense-mark.svg" alt="" width={size} height={size} className={className} />;
}
