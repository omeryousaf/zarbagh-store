"use client";

import { useState } from "react";

import { QtyStepper } from "@/components/qty-stepper";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { formatPkr } from "@/lib/format";
import { MIN_QTY } from "@/lib/order";
import type { BoxProduct } from "@/lib/products";
import { cn } from "@/lib/utils";

type KinnowBoxCardProps = {
  products: BoxProduct[];
  onAdd: (productId: string, qty: number) => void;
};

export function KinnowBoxCard({ products, onAdd }: KinnowBoxCardProps) {
  const [selectedId, setSelectedId] = useState(products[0]?.id ?? "");
  const [qty, setQty] = useState(MIN_QTY);
  const selected =
    products.find((product) => product.id === selectedId) ?? products[0];

  if (!selected) {
    return null;
  }

  return (
    <Card id="kinnow-box" className="scroll-mt-24 bg-background sm:col-span-2">
      <CardHeader>
        <p className="text-sm text-muted-foreground">{selected.grade}</p>
        <CardTitle className="text-lg">Kinnow box</CardTitle>
        <CardDescription>
          Same Bhalwal fruit, same price. Size is how many kinnows fill the box
          — fewer fruit means each one is larger.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col gap-4">
        <div className="flex flex-wrap items-start gap-4">
          <img
            src={selected.image.src}
            alt={selected.image.alt}
            width={selected.image.width}
            height={selected.image.height}
            decoding="async"
            className="size-36 shrink-0 rounded-lg object-cover sm:size-52"
          />
          <div className="min-w-0 flex-1 sm:flex-none">
            <p className="text-5xl font-semibold tracking-tight text-orchard tabular-nums">
              {selected.fruitCount}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              kinnows in this box
            </p>
            <p className="mt-1 text-base font-medium">{selected.sizeName}</p>
            <p className="mt-2 text-2xl font-semibold tracking-tight text-primary">
              {formatPkr(selected.pricePkr)}
              <span className="ml-1 text-sm font-normal text-muted-foreground">
                / {selected.unitLabel}
              </span>
            </p>
          </div>
          <div className="w-full sm:w-auto">
            <div className="inline-flex flex-col items-stretch gap-3">
              <QtyStepper
                id="qty-kinnow-box"
                label="Boxes"
                value={qty}
                onChange={setQty}
              />
              <Button
                className="w-0 min-w-full"
                size="lg"
                onClick={() => onAdd(selected.id, qty)}
              >
                Add to cart
              </Button>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <p id="kinnow-box-size-label" className="text-sm font-medium">
            Size
          </p>
          <div
            role="radiogroup"
            aria-labelledby="kinnow-box-size-label"
            className="grid grid-cols-3 gap-2"
          >
            {products.map((product) => {
              const isSelected = product.id === selected.id;
              return (
                <button
                  key={product.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  aria-label={`${product.sizeName}, ${product.fruitCount} kinnows`}
                  className={cn(
                    "flex cursor-pointer flex-col items-center gap-1 rounded-lg bg-paper p-2 text-center ring-1 ring-border transition-shadow sm:flex-row sm:gap-2 sm:text-left",
                    "focus-visible:ring-3 focus-visible:ring-ring/50",
                    isSelected && "ring-2 ring-primary",
                  )}
                  onClick={() => {
                    if (product.id === selectedId) {
                      return;
                    }
                    setSelectedId(product.id);
                    setQty(MIN_QTY);
                  }}
                >
                  <img
                    src={product.image.src}
                    alt=""
                    width={product.image.width}
                    height={product.image.height}
                    decoding="async"
                    className="size-12 shrink-0 rounded-md object-cover sm:size-14"
                  />
                  <span className="flex min-w-0 flex-col leading-tight sm:items-start">
                    <span className="text-lg font-semibold text-orchard tabular-nums sm:text-xl">
                      {product.fruitCount}
                    </span>
                    <span className="text-xs font-medium">{product.sizeName}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <p className="text-sm leading-6 text-muted-foreground">
          {selected.description} Best for {selected.bestFor.toLowerCase()}.
        </p>
      </CardContent>
    </Card>
  );
}
