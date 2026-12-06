export function EdgeBloom({
  src,
  side,
  top = "50%",
  shift,
  className = "",
}: {
  src: string;
  side: "left" | "right";
  top?: string;
  shift?: string;
  className?: string;
}) {
  const edge =
    side === "left"
      ? "left-0 [mask-image:linear-gradient(to_right,black_70%,transparent)]"
      : "right-0 [mask-image:linear-gradient(to_left,black_70%,transparent)]";
  const x = shift ?? (side === "left" ? "-34%" : "34%");

  return (
    <img
      src={src}
      alt=""
      aria-hidden="true"
      style={{ top, transform: `translate(${x}, -50%)` }}
      className={`pointer-events-none absolute z-0 w-[min(46vw,300px)] select-none ${edge} ${className}`}
    />
  );
}
