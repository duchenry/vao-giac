"use client";

import { trackEvent } from "@/app/lib/clientEvents";
import { ProductCombo } from "@/app/lib/productCombos";
import { useEffect, useState } from "react";

type ProductComboSectionProps = {
  comboId: string;
  resultId: string;
};

export function ProductComboSection({
  comboId,
  resultId,
}: ProductComboSectionProps) {
  const [combo, setCombo] = useState<ProductCombo | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let active = true;

    async function loadCombo() {
      try {
        const response = await fetch(`/api/product-combos/${comboId}`, {
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error("Cannot fetch product combo");
        }

        const data = (await response.json()) as ProductCombo;

        if (active) {
          setCombo(data);
        }
      } catch (error) {
        console.error(error);
      } finally {
        if (active) {
          setIsLoading(false);
        }
      }
    }

    loadCombo();

    return () => {
      active = false;
    };
  }, [comboId]);

  if (isLoading) {
    return (
      <section className="mt-8 glass-card rounded-[2rem] p-5">
        <p className="text-sm text-white/55">Đang tải gợi ý sản phẩm...</p>
      </section>
    );
  }

  if (!combo) return null;

  return (
    <section className="mt-8 glass-card rounded-[2rem] p-5">
      <p className="text-sm text-violet-200/80">Gợi ý cho tối nay</p>

      <h2 className="mt-2 text-2xl font-semibold leading-tight">
        {combo.title}
      </h2>

      <p className="mt-3 text-sm leading-6 text-white/60">
        {combo.subtitle}
      </p>

      <p className="mt-3 text-sm leading-6 text-white/45">
        {combo.description}
      </p>

      <div className="mt-5 space-y-3">
        {combo.products.map((product) => (
          <a
            key={product.id}
            href={product.affiliateUrl}
            target={product.affiliateUrl === "#" ? undefined : "_blank"}
            rel={product.affiliateUrl === "#" ? undefined : "noreferrer"}
            onClick={(event) => {
              if (product.affiliateUrl === "#") {
                event.preventDefault();
              }

              trackEvent({
                eventName: "product_clicked",
                resultId,
                comboId,
                productId: product.id,
                metadata: {
                  productTitle: product.title,
                },
              });
            }}
            className="group flex gap-4 rounded-3xl border border-white/10 bg-white/[0.055] p-3 transition active:scale-[0.99]"
          >
            <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-violet-500/25 via-blue-500/15 to-white/5">
              {product.imageUrl ? (
                <img
                  src={product.imageUrl}
                  alt={product.title}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center px-2 text-center">
                  <div className="h-8 w-8 rounded-full bg-white/12 shadow-[0_0_28px_rgba(139,92,246,0.35)]" />

                  <span className="mt-2 text-[10px] leading-3 text-white/35">
                    Ảnh sản phẩm
                  </span>
                </div>
              )}
            </div>

            <div className="min-w-0 flex-1 py-1">
              <span className="rounded-full border border-white/10 bg-white/8 px-2 py-1 text-[10px] text-white/55">
                {product.tag}
              </span>

              <h3 className="mt-2 text-sm font-semibold leading-5 text-white/90">
                {product.title}
              </h3>

              <p className="mt-1 text-xs leading-5 text-white/48">
                {product.reason}
              </p>

              <p className="mt-2 text-xs text-violet-200/75">Xem gợi ý →</p>
            </div>
          </a>
        ))}
      </div>

      <p className="mt-4 text-center text-[11px] leading-5 text-white/32">
        Đây là gợi ý theo kết quả Sleep Check, không phải lời khuyên y tế.
      </p>
    </section>
  );
}