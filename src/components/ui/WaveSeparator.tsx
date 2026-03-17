"use client";

interface WaveSeparatorProps {
  flip?: boolean;
  color?: string;
  className?: string;
}

export default function WaveSeparator({
  flip = false,
  color = "#FDF8F3",
  className = "",
}: WaveSeparatorProps) {
  return (
    <div
      className={`w-full overflow-hidden leading-[0] ${flip ? "rotate-180" : ""} ${className}`}
    >
      <svg
        viewBox="0 0 1440 54"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        className="w-full h-[40px] md:h-[54px]"
      >
        <path
          d="M0 22C120 44 240 54 360 46C480 38 600 12 720 6C840 0 960 14 1080 24C1200 34 1320 40 1380 42L1440 44V54H1380C1320 54 1200 54 1080 54C960 54 840 54 720 54C600 54 480 54 360 54C240 54 120 54 60 54H0V22Z"
          fill={color}
        />
      </svg>
    </div>
  );
}
