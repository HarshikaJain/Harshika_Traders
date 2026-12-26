import { sanityFetch } from '../../../sanity/lib/live';
import ProductCard from '../../../components/ProductCard';

const CATEGORY_TO_TYPE = {
  mobile: 'product',
  accessory: 'accessory',
  accessories: 'accessory',
  'bluetooth devices': 'bluetooth',
  bluetooth: 'bluetooth',
  'hp laptop': 'laptop',
  laptop: 'laptop',
  tv: 'tv',
  ac: 'ac',
  cooler: 'cooler',
  watch: 'watch',
};

export default async function CategoryPage({ params }) {
  // Await params in Next.js Server Components
  const { slug } = await params;
  const categorySlug = decodeURIComponent(slug);
  const mappedType = CATEGORY_TO_TYPE[categorySlug.toLowerCase()] || '';

  // Fetch products across all 8 schemas matching either category string or _type
  const { data: products } = await sanityFetch({
    query: `*[
      _type in ["product", "accessory", "bluetooth", "laptop", "tv", "ac", "cooler", "watch"]
      && (
        lower(coalesce(category, "")) == lower($categorySlug) ||
        ($mappedType != "" && _type == $mappedType)
      )
    ] | order(_createdAt desc) {
      _id,
      _type,
      "title": coalesce(title, name),
      name,
      brand,
      slug,
      price,
      image,
      images,
      rating,
      category,
      variants[]{
        configuration,
        price,
        originalPrice,
        isAvailable,
        colors[]{
          price,
          colorImages
        }
      }
    }`,
    params: { categorySlug, mappedType }
  });

  // Normalize image & price fallbacks before passing to ProductCard
  const normalizedProducts = (products || []).map((p) => {
    const baseVariant = p.variants?.[0];
    const baseColor = baseVariant?.colors?.[0];
    const imageAsset = p.image || p.images?.[0] || baseColor?.colorImages?.[0] || null;
    const displayPrice = p.price ?? baseVariant?.price ?? baseColor?.price ?? null;

    return {
      ...p,
      image: p.image || imageAsset,
      images: p.images?.length ? p.images : imageAsset ? [imageAsset] : [],
      price: displayPrice,
    };
  });

  return (
    <main className="min-h-screen bg-slate-50 dark:bg-slate-950 pt-12 px-6 pb-20">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <h1 className="text-5xl font-black text-slate-900 dark:text-white tracking-tighter uppercase">
            {categorySlug}
          </h1>
          <p className="text-slate-500 font-bold mt-2 uppercase tracking-widest text-sm">
            {normalizedProducts.length} Products Found
          </p>
        </div>

        {normalizedProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {normalizedProducts.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        ) : (
          <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] p-20 text-center border border-dashed border-slate-300 dark:border-slate-800">
            <p className="text-slate-400 font-bold text-xl">
              No products available in this category yet.
            </p>
          </div>
        )}
      </div>
    </main>
  );
}