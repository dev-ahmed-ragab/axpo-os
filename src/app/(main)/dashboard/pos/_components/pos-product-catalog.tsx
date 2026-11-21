"use client";

import * as React from "react";

import {
  Cable,
  Coffee,
  Croissant,
  CupSoda,
  Glasses,
  Headphones,
  Package,
  Pizza,
  Plus,
  Search,
  Shirt,
  Watch,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

import { type PosCategory, type PosProduct, posCategories, posProducts } from "./pos-data";

function getProductIcon(iconName: PosProduct["iconName"]) {
  switch (iconName) {
    case "coffee":
      return <Coffee className="size-4" />;
    case "cup-soda":
      return <CupSoda className="size-4" />;
    case "croissant":
      return <Croissant className="size-4" />;
    case "pizza":
      return <Pizza className="size-4" />;
    case "headphones":
      return <Headphones className="size-4" />;
    case "cable":
      return <Cable className="size-4" />;
    case "shirt":
      return <Shirt className="size-4" />;
    case "watch":
      return <Watch className="size-4" />;
    case "glasses":
      return <Glasses className="size-4" />;
    default:
      return <Package className="size-4" />;
  }
}

interface PosProductCatalogProps {
  onSelectProduct: (product: PosProduct) => void;
}

export function PosProductCatalog({ onSelectProduct }: PosProductCatalogProps) {
  const [selectedCategory, setSelectedCategory] = React.useState<PosCategory>("All");
  const [searchQuery, setSearchQuery] = React.useState("");

  const filteredProducts = React.useMemo(() => {
    return posProducts.filter((product) => {
      const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        product.name.toLowerCase().includes(q) ||
        product.sku.toLowerCase().includes(q) ||
        product.barcode.includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <Card className="flex flex-col">
      <CardHeader className="pb-3">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <CardTitle className="text-base font-semibold leading-none">Fast-Tap Product Catalog</CardTitle>
          <div className="relative w-full sm:w-64">
            <Search className="text-muted-foreground pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2" />
            <Input
              className="h-8 pl-8 text-xs"
              placeholder="Search SKU, name, barcode..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap items-center gap-1.5 pt-2">
          {posCategories.map((cat) => (
            <Button
              key={cat}
              variant={selectedCategory === cat ? "default" : "outline"}
              size="sm"
              className="h-7 px-2.5 text-xs"
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </Button>
          ))}
        </div>
      </CardHeader>

      <CardContent className="flex-1 pt-0">
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 xl:grid-cols-4">
          {filteredProducts.map((product) => (
            <button
              key={product.id}
              type="button"
              onClick={() => onSelectProduct(product)}
              className="group flex flex-col justify-between rounded-lg border bg-card p-3 text-left transition-all hover:border-primary/50 hover:bg-muted/30 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary"
            >
              <div className="space-y-2">
                <div className="flex items-start justify-between gap-1">
                  <div className="bg-muted text-muted-foreground flex size-8 items-center justify-center rounded-md border transition-colors group-hover:border-primary/30 group-hover:text-primary">
                    {getProductIcon(product.iconName)}
                  </div>
                  <Badge variant="secondary" className="h-4.5 px-1 text-[10px]">
                    {product.stock} left
                  </Badge>
                </div>
                <div>
                  <h4 className="line-clamp-2 text-xs font-medium text-foreground leading-snug">{product.name}</h4>
                  <p className="text-[10px] text-muted-foreground font-mono">{product.sku}</p>
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between border-t pt-2">
                <span className="font-mono text-xs font-semibold tabular-nums text-foreground">
                  ${product.price.toFixed(2)}
                </span>
                <span className="flex size-5 items-center justify-center rounded bg-primary/10 text-primary opacity-0 transition-opacity group-hover:opacity-100">
                  <Plus className="size-3" />
                </span>
              </div>
            </button>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="flex h-48 flex-col items-center justify-center text-center text-muted-foreground">
            <Package className="size-8 stroke-1 opacity-50" />
            <p className="mt-2 text-sm font-medium">No items found</p>
            <p className="text-xs">Try selecting another category or clearing your search query.</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
