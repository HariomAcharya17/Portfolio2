/** Box positions are percentages of the 1600 by 855 photo. */
const BOXES = [
  { label: "TrafficEye, my first IEEE paper", at: { left: "34%", top: "18.500%", width: "44.200%", height: "52%" } },
  { label: "Me", at: { left: "75%", top: "52.500%", width: "11.300%", height: "40.500%" } },
  { label: "Audience", at: { left: "22.300%", top: "66.500%", width: "15.800%", height: "33%" } },
];

export default function Detections() {
  return (
    <div className="relative overflow-hidden">
      <img
        src="/achievements/aimv2025/conference2.jpg"
        alt="Charmi Padh presenting the TrafficEye paper at the IEEE AIMV 2025 conference"
        width={1600}
        height={855}
        fetchPriority="high"
        className="w-full"
      />
      <div aria-hidden="true">
        {BOXES.map((b, i) => (
          <div
            key={b.label}
            className="detection absolute border-2 border-mark md:border-3"
            style={{ ...b.at, animationDelay: `${0.3 + i * 0.25}s` }}
          >
            <span className="absolute bottom-full -left-0.5 bg-mark px-1.5 text-xs font-semibold whitespace-nowrap text-[#1b1733] md:-left-[3px] md:px-2 md:py-0.5 md:text-base">
              {b.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
