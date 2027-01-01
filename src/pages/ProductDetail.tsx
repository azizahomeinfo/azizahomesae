import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { getProductByHandle, type ShopifyProduct } from "@/lib/shopify";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/stores/cartStore";
import { ArrowLeft, ShoppingCart } from "lucide-react";
import { toast } from "sonner";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";

const ProductDetail = () => {
  const { handle } = useParams();
  type ProductNode = ShopifyProduct["node"];
  type VariantNode = ProductNode["variants"]["edges"][number]["node"];
  const [product, setProduct] = useState<ProductNode | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedVariant, setSelectedVariant] = useState<VariantNode | null>(null);
  const addItem = useCartStore(state => state.addItem);

  useEffect(() => {
    const fetchProduct = async () => {
      if (!handle) return;
      
      try {
        setLoading(true);
        const productData = await getProductByHandle(handle);
        setProduct(productData);
        if (productData?.variants?.edges?.[0]) {
          setSelectedVariant(productData.variants.edges[0].node);
        }
      } catch (error) {
        console.error('Error fetching product:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [handle]);

  const handleAddToCart = () => {
    if (!product || !selectedVariant) return;

    const cartItem = {
      product: { node: product },
      variantId: selectedVariant.id,
      variantTitle: selectedVariant.title,
      price: selectedVariant.price,
      quantity: 1,
      selectedOptions: selectedVariant.selectedOptions || []
    };
    
    addItem(cartItem);
    toast.success("Added to cart", {
      description: `${product.title} has been added to your cart.`
    });
  };

  if (loading) {
    return (
      <div className="min-h-[100svh] flex flex-col bg-background">
        <Navigation />
        <main id="main-content" className="flex-1 container mx-auto px-5 pt-[120px] pb-20 flex items-center justify-center">
          <div className="text-center">
            <p className="text-muted-foreground">Loading product...</p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-[100svh] flex flex-col bg-background">
        <Helmet>
          <title>Product Not Found | Aziza Home</title>
          <meta name="robots" content="noindex, follow" />
        </Helmet>
        <Navigation />
        <main id="main-content" className="flex-1 container mx-auto px-5 pt-[120px] pb-20 flex items-center justify-center">
          <div className="text-center space-y-5 max-w-md">
            <h1 className="text-3xl font-heading font-semibold text-foreground">Product not found</h1>
            <p className="text-base text-muted-foreground">
              This individual item is unavailable. Explore our fixed-scope apartment furnishing packages from AED 26,000.
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-1">
              <Link
                to="/packages"
                className="inline-flex items-center justify-center min-h-[44px] px-6 bg-primary text-primary-foreground text-sm font-medium hover:bg-accent transition-colors"
              >
                View furnishing packages
              </Link>
              <Link
                to="/"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 bg-secondary text-foreground text-sm font-medium hover:bg-secondary/80 transition-colors"
              >
                <ArrowLeft className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
                Back to home
              </Link>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const productPrice = selectedVariant?.price ? parseFloat(selectedVariant.price.amount).toFixed(0) : '0';
  const productDescription = product.description ? product.description.substring(0, 155) : 'Premium furnishing package for Dubai properties';

  return (
    <>
      <Helmet>
        <title>{product.title} - AED {productPrice} | Aziza Home Dubai Furnishing Packages</title>
        <meta name="description" content={productDescription} />
        <meta name="keywords" content={`${product.title}, Dubai furnishing package, furniture package Dubai, home furnishing Dubai, Aziza Home`} />
        <link rel="canonical" href={`https://www.azizahomes.com/product/${handle}`} />
        
        {/* Open Graph Meta Tags */}
        <meta property="og:type" content="product" />
        <meta property="og:title" content={`${product.title} - AED ${productPrice}`} />
        <meta property="og:description" content={productDescription} />
        <meta property="og:url" content={`https://www.azizahomes.com/product/${handle}`} />
        {product.images?.edges?.[0] && (
          <meta property="og:image" content={product.images.edges[0].node.url} />
        )}
        <meta property="og:site_name" content="Aziza Home" />
        
        {/* Product Schema */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            "name": product.title,
            "description": productDescription,
            "image": product.images?.edges?.[0]?.node.url,
            "offers": {
              "@type": "Offer",
              "price": productPrice,
              "priceCurrency": "AED",
              "availability": selectedVariant?.availableForSale ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
              "seller": {
                "@type": "Organization",
                "name": "Aziza Home"
              }
            }
          })}
        </script>
      </Helmet>
      
      <div className="min-h-screen">
        <Navigation />
        <main id="main-content" className="container mx-auto px-4 pt-28 pb-20 md:pt-32 md:pb-24">
        <div className="flex items-center justify-between mb-8">
          <Link to="/packages" className="inline-flex items-center min-h-[44px] text-muted-foreground hover:text-foreground">
            <ArrowLeft className="w-4 h-4 me-2 rtl:rotate-180" aria-hidden="true" />
            Back to packages
          </Link>
          <CartDrawer />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="space-y-4">
            {product.images?.edges?.map((image, index) => (
              <div key={index} className="rounded-lg overflow-hidden bg-secondary/20">
                <img 
                  src={image.node.url} 
                  alt={image.node.altText || product.title}
                  className="w-full h-auto object-cover"
                />
              </div>
            ))}
          </div>

          <div className="space-y-6">
            <div>
              <h1 className="text-4xl font-heading font-semibold mb-4">{product.title}</h1>
              <p className="text-3xl font-bold text-primary">
                AED {parseFloat(selectedVariant?.price.amount || '0').toFixed(0)}
              </p>
            </div>

            <div className="prose prose-sm max-w-none">
              <p className="text-muted-foreground">{product.description}</p>
            </div>

            {product.options?.length > 0 && product.options[0].values.length > 1 && (
              <div className="space-y-4">
                {product.options.map((option) => (
                  <div key={option.name}>
                    <label className="block text-sm font-medium mb-2">{option.name}</label>
                    <div className="flex gap-2 flex-wrap">
                      {option.values.map((value: string) => {
                        const variant = product.variants.edges.find((v) =>
                          v.node.selectedOptions.some((opt) => opt.name === option.name && opt.value === value)
                        );
                        const isSelected = selectedVariant?.id === variant?.node.id;
                        
                        return (
                          <Button
                            key={value}
                            variant={isSelected ? "default" : "outline"}
                            onClick={() => setSelectedVariant(variant?.node)}
                            disabled={!variant?.node.availableForSale}
                          >
                            {value}
                          </Button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            )}

            <Button 
              onClick={handleAddToCart}
              className="w-full" 
              size="lg"
              disabled={!selectedVariant?.availableForSale}
            >
              <ShoppingCart className="w-4 h-4 me-2" aria-hidden="true" />
              Add to Cart
            </Button>
          </div>
        </div>
        </main>
      <Footer />
    </div>
    </>
  );
};

export default ProductDetail;
