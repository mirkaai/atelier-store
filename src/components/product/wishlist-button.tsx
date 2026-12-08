"use client";

import { useState } from "react";
import { HeartIcon } from "@/components/icons";

const variants = {
  // Translucent paper backing keeps the icon legible on dark photography
  overlay: "btn-icon size-9 bg-paper/85 text-ink backdrop-blur-sm transition-colors hover:bg-paper",
  // Square outlined control that sits beside a full-height button
  outline: "btn-icon size-12 shrink-0 border border-line-strong text-ink transition-colors hover:bg-ink hover:text-paper",
};

export function WishlistButton({
  productName,
  variant = "overlay",
}: {
  productName: string;
  variant?: keyof typeof variants;
}) {
  const [saved, setSaved] = useState(false);

  return (
    <button
      type="button"
      aria-pressed={saved}
      aria-label={saved ? `Remove ${productName} from wishlist` : `Save ${productName} to wishlist`}
      onClick={() => setSaved((value) => !value)}
      className={variants[variant]}
    >
      <HeartIcon fill={saved ? "currentColor" : "none"} />
    </button>
  );
}
