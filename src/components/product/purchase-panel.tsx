"use client";

import { useEffect, useId, useState } from "react";
import { WishlistButton } from "./wishlist-button";

type PurchasePanelProps = {
  productName: string;
  soldOut: boolean;
  sizes?: string[];
  soldOutSizes?: string[];
};

// No cart backend yet: "Add to bag" and "Notify me" confirm locally only.
export function PurchasePanel({ productName, soldOut, sizes, soldOutSizes = [] }: PurchasePanelProps) {
  const [size, setSize] = useState<string | null>(null);
  const [sizeError, setSizeError] = useState(false);
  const [added, setAdded] = useState(false);
  const [notify, setNotify] = useState(false);
  const errorId = useId();

  useEffect(() => {
    if (!added) return;
    const timer = setTimeout(() => setAdded(false), 3000);
    return () => clearTimeout(timer);
  }, [added]);

  const needsSize = Boolean(sizes?.length);

  function addToBag() {
    if (needsSize && !size) {
      setSizeError(true);
      return;
    }
    setAdded(true);
  }

  return (
    <div className="flex flex-col gap-6">
      {needsSize && !soldOut && (
        <fieldset aria-describedby={sizeError ? errorId : undefined}>
          <legend className="label mb-3">
            Size{size && <span className="ml-2 tracking-normal text-muted normal-case">{size}</span>}
          </legend>
          <div className="grid grid-cols-5 gap-1 sm:grid-cols-6 lg:grid-cols-5 xl:grid-cols-6">
            {sizes!.map((option) => {
              const unavailable = soldOutSizes.includes(option);
              return (
                <label key={option} className="relative">
                  <input
                    type="radio"
                    name="size"
                    value={option}
                    disabled={unavailable}
                    checked={size === option}
                    onChange={() => {
                      setSize(option);
                      setSizeError(false);
                    }}
                    className="peer sr-only"
                  />
                  <span
                    className={[
                      "flex h-12 items-center justify-center border text-body transition-colors",
                      "border-line peer-checked:border-ink peer-checked:bg-ink peer-checked:text-paper",
                      "peer-focus-visible:outline peer-focus-visible:outline-1 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ink",
                      unavailable
                        ? "cursor-not-allowed text-subtle line-through"
                        : "cursor-pointer hover:border-ink",
                    ].join(" ")}
                  >
                    {option}
                    {unavailable && <span className="sr-only"> (sold out)</span>}
                  </span>
                </label>
              );
            })}
          </div>
          {sizeError && (
            <p id={errorId} role="alert" className="mt-3 text-caption text-danger">
              Please select a size.
            </p>
          )}
        </fieldset>
      )}

      <div className="flex gap-2">
        {soldOut ? (
          <button type="button" disabled className="btn btn-primary btn-block">
            Sold out
          </button>
        ) : (
          <button type="button" onClick={addToBag} className="btn btn-primary btn-block">
            {added ? "Added to bag" : "Add to bag"}
          </button>
        )}
        <WishlistButton productName={productName} variant="outline" />
      </div>

      {soldOut && (
        <button
          type="button"
          onClick={() => setNotify(true)}
          disabled={notify}
          className="btn btn-secondary btn-block -mt-4"
        >
          {notify ? "We'll email you when it's back" : "Notify me when available"}
        </button>
      )}

      <p role="status" aria-live="polite" className="sr-only">
        {added ? `${productName}${size ? `, size ${size},` : ""} added to bag` : ""}
        {notify ? `You'll be notified when ${productName} is back in stock` : ""}
      </p>
    </div>
  );
}
