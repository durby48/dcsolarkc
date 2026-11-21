// DC Solar KC's BBB Accredited Business seal (A+), exactly as issued by BBB's
// Business Portal for business id 1000089123. BBB's seal license requires the
// official dynamic image linked to the business profile — don't copy the
// image locally or restyle it. The horizontal 200x42 variant (dark text) is used because
// the white-text seal from the portal is unreadable on the tan header.
export function BbbSeal({ className = "h-8 w-auto sm:h-9" }: { className?: string }) {
  return (
    <a
      href="https://www.bbb.org/us/mo/lees-summit/profile/solar-installation/dc-solar-kc-0714-1000089123/#sealclick"
      target="_blank"
      rel="nofollow noopener"
      className="flex shrink-0 items-center"
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- BBB's dynamic seal must load from BBB */}
      <img
        src="https://seal-nebraska.bbb.org/seals/blue-seal-200-42-bbb-1000089123.png"
        alt="DC Solar KC BBB Business Review"
        width={200}
        height={42}
        style={{ border: 0 }}
        className={className}
      />
    </a>
  );
}
