import React from "react";

export default function LeftMarquee({
  text =
    "The Microsoft CMT service was used for managing the peer-reviewing process for this conference. This service was provided for free by Microsoft and they bore all expenses, including costs for Azure cloud services as well as for software development and support.",
  speed = 40,
  className = "",
}) {
  return (
    <div
      className={`relative w-full overflow-hidden text-pastel-pink bg-third/90 border border-third rounded-2xl p-3 flex items-center gap-3 ${className}`}
      role="marquee"
      aria-label="Scrolling announcement"
    >
      {/* Fixed label on left */}
      <p className="text-xs md:text-sm text-pink-200 font-bold whitespace-nowrap">
        CMT ACKNOWLEDGEMENT:
      </p>

      {/* Marquee section */}
      <div
        className="marquee-viewport flex-1"
        style={{
          "--marquee-duration": `${speed}s`,
        }}
      >
        <div className="marquee-track">
          <span className="marquee-text">{text}</span>
          <span aria-hidden className="marquee-text">{text}</span>
        </div>
      </div>
    </div>
  );
}
