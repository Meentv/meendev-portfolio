type Props = {
  className?: string;
};

/**
 * The MEENDEV wordmark, used exactly as supplied. The artwork carries a near
 * black plate, so screen blending lets it sit on the dark surfaces without a
 * visible rectangle.
 */
export default function Logo({ className }: Props) {
  return (
    <img
      src="/logo.png"
      alt="MEENDEV"
      width={1200}
      height={480}
      className={className}
      style={{ mixBlendMode: 'screen' }}
      decoding="async"
    />
  );
}
