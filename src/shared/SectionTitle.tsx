import React from "react";

function SectionTitle({
  title,
  subtitle,
}: {
  title: string;
  subtitle: string;
}) {
  return (
    <div className="sectionTitle mb-10 md:mb-12">
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFFC8C]/80 text-[#2B2B2B] text-xs font-semibold tracking-wider uppercase mb-3">
        <span className="w-1.5 h-1.5 rounded-full bg-[#FF9137] animate-pulse"></span>
        <span>{title}</span>
      </div>
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-[#2B2B2B]">
        {subtitle}
      </h2>
    </div>
  );
}

export default SectionTitle;
