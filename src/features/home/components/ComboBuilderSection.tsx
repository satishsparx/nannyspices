import { useState } from 'react';
import { Check, Plus, ShoppingBag, Sparkles, Trash2 } from 'lucide-react';
import { DietaryIndicator } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { siteConfig } from '@/data/site-config';
import { useAppDispatch } from '@/store';
import { addMultipleToCart } from '@/store/cartSlice';
import { pushToast } from '@/store/uiSlice';
import type { Category, Product } from '@/types/domain';
import { formatPrice, getDefaultVariant } from '@/utils/formatters';

interface ComboSelectionItem {
  product: Product;
  variantId: string;
  quantity: number;
}

export function ComboBuilderSection({
  products,
  categories,
}: {
  products: Product[];
  categories: Category[];
}) {
  const dispatch = useAppDispatch();
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<string>('all');

  // Pre-seed a warm starter selection of 2 iconic pairings so customers see live totals immediately
  const [selectedItems, setSelectedItems] = useState<ComboSelectionItem[]>(() => {
    const starterIds = ['karam-podi', 'mango-avakaya'];
    return starterIds
      .map((id) => products.find((p) => p.id === id))
      .filter((p): p is Product => Boolean(p))
      .map((product) => ({
        product,
        variantId: getDefaultVariant(product).id,
        quantity: 1,
      }));
  });

  const visibleProducts = products
    .filter((p) => activeCategoryFilter === 'all' || p.categoryId === activeCategoryFilter)
    .slice(0, 8);

  const addComboItem = (product: Product) => {
    const existingIdx = selectedItems.findIndex((i) => i.product.id === product.id);
    if (existingIdx !== -1) {
      setSelectedItems((prev) =>
        prev.map((item, idx) => {
          if (idx !== existingIdx) return item;
          const variant =
            item.product.variants.find((v) => v.id === item.variantId) ??
            getDefaultVariant(item.product);
          return {
            ...item,
            quantity: Math.min(variant.stock, item.quantity + 1),
          };
        }),
      );
      return;
    }

    const defaultVariant = getDefaultVariant(product);
    if (defaultVariant.stock <= 0) return;

    setSelectedItems((prev) => [
      ...prev,
      {
        product,
        variantId: defaultVariant.id,
        quantity: 1,
      },
    ]);
  };

  const updateItemVariant = (productId: string, variantId: string) => {
    setSelectedItems((prev) =>
      prev.map((item) => {
        if (item.product.id !== productId) return item;
        const variant = item.product.variants.find((v) => v.id === variantId);
        return {
          ...item,
          variantId,
          quantity: variant ? Math.min(item.quantity, Math.max(1, variant.stock)) : 1,
        };
      }),
    );
  };

  const removeComboItem = (productId: string) => {
    setSelectedItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const rawTotal = selectedItems.reduce((sum, entry) => {
    const variant =
      entry.product.variants.find((v) => v.id === entry.variantId) ??
      getDefaultVariant(entry.product);
    return sum + variant.price * entry.quantity;
  }, 0);

  const totalUnits = selectedItems.reduce((sum, entry) => sum + entry.quantity, 0);
  const comboRule = siteConfig.comboDiscount;
  const qualifiesForComboDiscount =
    comboRule.enabled && selectedItems.length >= comboRule.minItems;
  const discountAmount = qualifiesForComboDiscount
    ? Math.round((rawTotal * comboRule.discountPercentage) / 100)
    : 0;
  const finalTotal = Math.max(0, rawTotal - discountAmount);

  const handleAddEntireComboToCart = () => {
    if (selectedItems.length === 0) return;
    const payload = selectedItems.map((entry) => {
      const variant =
        entry.product.variants.find((v) => v.id === entry.variantId) ??
        getDefaultVariant(entry.product);
      return {
        productId: entry.product.id,
        productSlug: entry.product.slug,
        productName: entry.product.name,
        teluguName: entry.product.teluguName,
        variantId: variant.id,
        weight: variant.weight,
        unitPrice: variant.price,
        originalUnitPrice: variant.originalPrice,
        quantity: entry.quantity,
        maxStock: variant.stock,
        image: entry.product.images[0]?.url ?? '',
        dietaryType: entry.product.dietaryType,
      };
    });

    dispatch(addMultipleToCart(payload));
    dispatch(
      pushToast({
        variant: 'success',
        title: 'Custom combo added to cart',
        description: `${selectedItems.length} varieties (${totalUnits} packs) added to your basket.`,
      }),
    );
  };

  return (
    <section
      id="combo-builder"
      aria-labelledby="combo-builder-heading"
      className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      <div id="combo-builder-heading">
        <SectionHeading
          eyebrow="Curate Your Kitchen Box"
          title="Build Your Own Combo"
          teluguSubtitle="మీకు నచ్చిన రకాలతో స్వంత కాంబో బాక్స్ తయారు చేయండి"
          description="Pick your favorite spices, podis, pickles, vadiyalu, or dry seafood, choose individual pack weights, and add the complete bundle to your basket in one click."
        />
      </div>

      {/* Category Filter Pills */}
      <div className="mt-7 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setActiveCategoryFilter('all')}
          className={`cursor-pointer rounded-full border px-4 py-2 text-xs font-semibold transition ${
            activeCategoryFilter === 'all'
              ? 'border-chilli-500 bg-chilli-500 text-white'
              : 'border-earth-900/15 bg-white text-earth-800 hover:border-chilli-500'
          }`}
        >
          Popular Picks
        </button>
        {categories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setActiveCategoryFilter(cat.id)}
            className={`cursor-pointer rounded-full border px-4 py-2 text-xs font-semibold transition ${
              activeCategoryFilter === cat.id
                ? 'border-chilli-500 bg-chilli-500 text-white'
                : 'border-earth-900/15 bg-white text-earth-800 hover:border-chilli-500'
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-7 lg:grid-cols-12">
        {/* Left: Product Selector Grid */}
        <div className="grid gap-3.5 sm:grid-cols-2 lg:col-span-7">
          {visibleProducts.map((product) => {
            const isAdded = selectedItems.some((i) => i.product.id === product.id);
            const defaultVariant = getDefaultVariant(product);

            return (
              <div
                key={product.id}
                className={`flex items-center gap-3.5 rounded-2xl border p-3 transition-all ${
                  isAdded
                    ? 'border-chilli-500 bg-chilli-50/40 shadow-warm-xs'
                    : 'border-earth-900/10 bg-white hover:border-earth-900/25'
                }`}
              >
                <img
                  src={product.images[0]?.url}
                  alt={product.name}
                  loading="lazy"
                  className="h-18 w-20 shrink-0 rounded-xl object-cover"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <DietaryIndicator type={product.dietaryType} />
                    <p className="truncate text-sm font-bold text-earth-900">{product.name}</p>
                  </div>
                  <p lang="te" className="font-telugu truncate text-[11px] text-earth-500">
                    {product.teluguName}
                  </p>
                  <p className="mt-1 text-xs font-semibold text-chilli-600">
                    From {formatPrice(defaultVariant.price)} ({defaultVariant.weight})
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => addComboItem(product)}
                  aria-label={isAdded ? `Add one more ${product.name}` : `Add ${product.name} to combo`}
                  className={`flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border transition ${
                    isAdded
                      ? 'border-curry-500 bg-curry-500 text-white hover:bg-curry-600'
                      : 'border-earth-900/15 bg-cream-100 text-earth-900 hover:border-chilli-500 hover:bg-chilli-500 hover:text-white'
                  }`}
                >
                  {isAdded ? (
                    <Check className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Plus className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </div>
            );
          })}
        </div>

        {/* Right: Dynamic Combo Summary Card */}
        <div className="lg:col-span-5">
          <div className="sticky top-24 rounded-3xl border border-earth-900/12 bg-white p-5 shadow-warm-md sm:p-6">
            <div className="flex items-start justify-between gap-3 border-b border-earth-900/10 pb-4">
              <div>
                <h3 className="font-display text-xl font-bold text-earth-900">
                  Your Custom Combo ({selectedItems.length} items)
                </h3>
                {comboRule.enabled && (
                  <p className="mt-1 flex items-center gap-1.5 text-xs font-medium text-curry-600">
                    <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{comboRule.label}</span>
                  </p>
                )}
              </div>
              {selectedItems.length > 0 && (
                <button
                  type="button"
                  onClick={() => setSelectedItems([])}
                  className="cursor-pointer text-xs font-semibold text-earth-500 underline hover:text-chilli-600"
                >
                  Clear
                </button>
              )}
            </div>

            {selectedItems.length === 0 ? (
              <div className="py-10 text-center text-sm text-earth-600">
                Select products on the left to start building your custom pantry box.
              </div>
            ) : (
              <ul className="mt-4 max-h-80 space-y-3 overflow-y-auto pr-1">
                {selectedItems.map((entry) => {
                  const activeVariant =
                    entry.product.variants.find((v) => v.id === entry.variantId) ??
                    getDefaultVariant(entry.product);
                  return (
                    <li
                      key={entry.product.id}
                      className="rounded-2xl border border-earth-900/10 bg-cream-100/70 p-3"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-sm font-bold text-earth-900">
                            {entry.product.name}
                          </p>
                          <p className="text-xs text-earth-500">
                            {formatPrice(activeVariant.price)} × {entry.quantity} ={' '}
                            <strong className="text-earth-900">
                              {formatPrice(activeVariant.price * entry.quantity)}
                            </strong>
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeComboItem(entry.product.id)}
                          aria-label={`Remove ${entry.product.name} from combo`}
                          className="cursor-pointer rounded-full p-1 text-earth-400 hover:bg-chilli-50 hover:text-chilli-600"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>

                      <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap gap-1">
                          {entry.product.variants.map((v) => (
                            <button
                              key={v.id}
                              type="button"
                              disabled={v.stock <= 0}
                              onClick={() => updateItemVariant(entry.product.id, v.id)}
                              className={`cursor-pointer rounded-full border px-2.5 py-0.5 text-[11px] font-semibold transition ${
                                v.id === activeVariant.id
                                  ? 'border-chilli-500 bg-chilli-500 text-white'
                                  : 'border-earth-900/15 bg-white text-earth-700 hover:border-chilli-500'
                              }`}
                            >
                              {v.weight}
                            </button>
                          ))}
                        </div>

                        <div className="inline-flex items-center gap-1.5 rounded-full border border-earth-900/15 bg-white px-2 py-0.5 text-xs font-semibold">
                          <button
                            type="button"
                            onClick={() =>
                              setSelectedItems((prev) =>
                                prev.map((it) =>
                                  it.product.id === entry.product.id
                                    ? { ...it, quantity: Math.max(1, it.quantity - 1) }
                                    : it,
                                ),
                              )
                            }
                            aria-label={`Decrease ${entry.product.name} combo quantity`}
                            className="cursor-pointer px-1 text-earth-700 hover:text-chilli-500"
                          >
                            −
                          </button>
                          <span className="min-w-4 text-center">{entry.quantity}</span>
                          <button
                            type="button"
                            onClick={() =>
                              setSelectedItems((prev) =>
                                prev.map((it) =>
                                  it.product.id === entry.product.id
                                    ? {
                                        ...it,
                                        quantity: Math.min(activeVariant.stock, it.quantity + 1),
                                      }
                                    : it,
                                ),
                              )
                            }
                            aria-label={`Increase ${entry.product.name} combo quantity`}
                            className="cursor-pointer px-1 text-earth-700 hover:text-chilli-500"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}

            <div className="mt-5 space-y-2 border-t border-earth-900/10 pt-4 text-sm">
              <div className="flex justify-between text-earth-600">
                <span>Items Total ({totalUnits} packs)</span>
                <span className="font-semibold text-earth-900">{formatPrice(rawTotal)}</span>
              </div>
              {comboRule.enabled && discountAmount > 0 && (
                <div className="flex justify-between text-curry-600">
                  <span>Configured Combo Savings ({comboRule.discountPercentage}%)</span>
                  <span>−{formatPrice(discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between text-base font-bold text-earth-900">
                <span>Estimated Combo Value</span>
                <span className="text-xl text-chilli-600">{formatPrice(finalTotal)}</span>
              </div>
              <p className="text-[11px] text-earth-500">
                Note: Cart discounts apply configurable coupon rules; combo preview illustrates configurable bundle savings.
              </p>
            </div>

            <div className="mt-5">
              <Button
                variant="primary"
                size="lg"
                fullWidth
                disabled={selectedItems.length === 0}
                onClick={handleAddEntireComboToCart}
                leftIcon={<ShoppingBag className="h-4 w-4" aria-hidden="true" />}
              >
                Add Entire Combo to Cart
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
