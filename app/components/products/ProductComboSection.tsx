"use client";

import {
  getProductCombo,
  type ProductItem,
} from "../../lib/productCombos";
import { trackEvent } from "../../lib/clientEvents";

export type ProductComboPlacement =
  | "result"
  | "listen";

type ProductComboSectionProps = {
  comboId: string;
  resultId: string;
  placement?: ProductComboPlacement;
};

function ProductImage({
  product,
}: {
  product: ProductItem;
}) {
  if (product.imageUrl) {
    return (
      <div
        role="img"
        aria-label={product.title}
        className="h-16 w-16 shrink-0 rounded-2xl border border-white/8 bg-cover bg-center"
        style={{
          backgroundImage: `url("${product.imageUrl}")`,
        }}
      />
    );
  }

  return (
    <div
      aria-hidden="true"
      className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-white/8 bg-gradient-to-br from-violet-400/20 to-sky-400/10 text-lg text-white/55"
    >
      ◌
    </div>
  );
}

export function ProductComboSection({
  comboId,
  resultId,
  placement = "result",
}: ProductComboSectionProps) {
  const combo = getProductCombo(
    comboId,
  );

  const eyebrow =
    placement === "listen"
      ? "GỢI Ý CHO PHIÊN NGHE NÀY"
      : "GỢI Ý DỰA TRÊN LỰA CHỌN CỦA BẠN";

  return (
    <section
      aria-labelledby="product-combo-title"
      data-result-id={resultId}
      data-placement={placement}
      className="mt-6 rounded-3xl border border-white/10 bg-white/[0.04] p-5"
    >
      <p className="text-[11px] font-medium tracking-wide text-violet-200/70">
        {eyebrow}
      </p>

      <h2
        id="product-combo-title"
        className="mt-1.5 text-lg font-semibold leading-6 text-white/92"
      >
        {combo.title}
      </h2>

      <p className="mt-2 text-sm leading-5 text-white/55">
        {combo.subtitle}
      </p>

      <div className="mt-4 space-y-3">
        {combo.products.slice(0, 2).map(
          (product) => {
            const hasAffiliateUrl =
              product.affiliateUrl.trim()
                .length > 0;

            return (
              <article
                key={product.id}
                className="rounded-2xl border border-white/8 bg-black/10 p-3.5"
              >
                <div className="flex gap-3">
                  <ProductImage
                    product={product}
                  />

                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] font-medium uppercase tracking-wide text-violet-200/65">
                      {product.tag}
                    </p>

                    <h3 className="mt-0.5 text-sm font-medium leading-5 text-white/88">
                      {product.title}
                    </h3>

                    <p className="mt-1 text-xs leading-5 text-white/48">
                      {product.reason}
                    </p>
                  </div>
                </div>

                {hasAffiliateUrl ? (
                  <a
                    href={
                      product.affiliateUrl
                    }
                    target="_blank"
                    rel="noopener noreferrer sponsored"
                    onClick={() => {
                      void trackEvent({
                        eventName:
                          "affiliate_clicked",
                        resultId,
                        comboId,
                        productId:
                          product.id,
                        metadata: {
                          productTag:
                            product.tag,
                          placement,
                        },
                      });
                    }}
                    className="mt-3 flex w-full items-center justify-center rounded-xl border border-violet-300/20 bg-violet-400/10 px-4 py-2.5 text-xs font-medium text-violet-100 transition hover:bg-violet-400/15 active:scale-[0.99]"
                  >
                    Xem sản phẩm
                  </a>
                ) : (
                  <span className="mt-3 flex w-full cursor-not-allowed items-center justify-center rounded-xl border border-white/8 bg-white/[0.035] px-4 py-2.5 text-xs text-white/35">
                    Sắp cập nhật
                  </span>
                )}
              </article>
            );
          },
        )}
      </div>

      <p className="mt-4 text-center text-[11px] leading-4 text-white/35">
        Bạn không cần mua cả bộ. Một số
        liên kết có thể là liên kết tiếp
        thị; bạn không trả thêm chi phí.
      </p>
    </section>
  );
}