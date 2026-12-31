import { DownloadButtonProps } from "@/types/downloadButtonCV";
import React from "react";

export default function DownloadButtonCV({
  label,
  fileUrl,
}: DownloadButtonProps) {
  return (
    <a
      href={fileUrl}
      download="CV_Bryan_Zavala_FullStack.pdf"
      className="inline-flex items-center rounded-md bg-primary px-4 py-2 text-white hover:bg-primary/80 transition-colors duration-200 outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
    >
      {label}
    </a>
  );
}
