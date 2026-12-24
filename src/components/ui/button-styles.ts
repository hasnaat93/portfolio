/** Shared look for links and buttons that act as calls to action. */
const base =
  "inline-flex items-center justify-center gap-2.5 rounded-full font-medium tracking-[-0.01em] whitespace-nowrap transition-[background-color,border-color,color,box-shadow] duration-300 ease-out-soft";

/** Polished light metal. One per view. */
const primary =
  "bg-linear-to-b from-white to-[#ccd3e2] text-ink shadow-[inset_0_1px_0_#fff,inset_0_-1px_0_rgb(20_28_50/0.25),0_10px_30px_-12px_rgb(111_155_255/0.55)] hover:to-[#e6eaf4] hover:shadow-[inset_0_1px_0_#fff,inset_0_-1px_0_rgb(20_28_50/0.2),0_14px_40px_-10px_rgb(111_155_255/0.8)]";

const sizes = {
  /** Shares one row with the CV button on phones, so it tightens up there. */
  md: "min-h-13 px-4 text-[0.9375rem] sm:px-6 sm:text-[1.0625rem]",
  lg: "min-h-16 px-10 text-xl",
};

export const primaryButton = (size: keyof typeof sizes = "md") => `${base} ${primary} ${sizes[size]}`;
