import Image from "next/image";
import { Motion } from "@/app/(pillar)/_components/Motion";
import {
  ProductCardLink,
  ProductMetrics,
} from "@/app/(pillar)/_components/ProductMetrics";
import { content, type Product } from "@/app/(pillar)/content";

function ProductCard({ product }: { product: Product }) {
  const href = product.linkCategory.find((link) => link.href.trim())?.href.trim();

  return (
    <ProductCardLink href={href} slug={product.slug}>
      <div className="relative aspect-video w-[72px] shrink-0 overflow-hidden rounded-lg bg-card md:w-32">
        {product.image && (
          <Image
            src={product.image}
            alt=""
            fill
            sizes="(max-width: 767px) 72px, 128px"
            unoptimized
            className="object-cover"
          />
        )}
      </div>
      <div className="flex min-w-0 flex-1 flex-col justify-center px-2 py-1">
        <div className="flex items-start justify-between gap-3">
          <h3 className="line-clamp-2 text-[15px] font-medium text-foreground">
            {product.title}
          </h3>
        </div>
        <ProductMetrics slug={product.slug} />
      </div>
    </ProductCardLink>
  );
}

export function Products() {
  return (
    <Motion inView>
      <section id="products" className="scroll-mt-24 grid gap-4 md:grid-cols-[96px_1fr] md:gap-x-8">
        <h2 className="text-sm text-muted-foreground">Products</h2>
        <div className="flex flex-col gap-3">
          {content.products.map((product, index) => (
            <Motion key={product.slug} inView delay={index * 0.05}>
              <ProductCard product={product} />
            </Motion>
          ))}
        </div>
      </section>
    </Motion>
  );
}