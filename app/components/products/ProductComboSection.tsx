"use client";

import { trackEvent } from "@/app/lib/clientEvents";
import { getProductCombo } from "@/app/lib/productCombos";
import Image from "next/image";

type ProductComboSectionProps = {
  comboId: string;
  resultId: string;
};

export function ProductComboSection({
  comboId,
  resultId,
}: ProductComboSectionProps) {
  const combo = getProductCombo(comboId);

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
        {combo.products.map((product) => {
          const hasAffiliateUrl =
            product.affiliateUrl.trim().length > 0 &&
            product.affiliateUrl !== "#";

          return (
          <a
            key={product.id}
            href={
              hasAffiliateUrl
                ? product.affiliateUrl
                : undefined
            }
            aria-label={`Xem gợi ý: ${product.title}`}
            aria-disabled={!hasAffiliateUrl}
            target={hasAffiliateUrl ? "_blank" : undefined}
            rel={
              hasAffiliateUrl
                ? "noopener noreferrer sponsored"
                : undefined
            }
            onClick={(event) => {
              if (!hasAffiliateUrl) {
                event.preventDefault();
                return;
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
                <Image
                  src={product.imageUrl}
                  alt={product.title}
                  fill
                  sizes="96px"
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

              <span className="mt-2 block text-xs text-violet-200/75">
                {hasAffiliateUrl
                  ? "Xem sản phẩm →"
                  : "Link đang được cập nhật"}
              </span>
            </div>
          </a>
          );
        })}
      </div>

      <p className="mt-4 text-center text-[11px] leading-5 text-white/32">
        Một số liên kết là liên kết tiếp thị liên kết. Vào Giấc có thể nhận hoa hồng nếu bạn mua, giá của bạn không thay đổi. Đây không phải lời khuyên y tế.
      </p>
    </section>
  );
}
