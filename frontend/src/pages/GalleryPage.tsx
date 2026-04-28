import { useState, useEffect, useMemo } from "react";
import { Image as ImageIcon, X, Loader2, ZoomIn } from "lucide-react";
import api from "@/api/axios";

const BASE_URL = "htthttps://jntuk-cair-website.onrender.comp://localhost:5000";

// ✅ Maps DB category keys to display names
const CATEGORY_LABELS: Record<string, string> = {
  international_events: "International Events",
  departments: "Departments of JNTUK",
};

interface Image {
  id: number;
  url: string;
  caption: string | null;
  section: string;
  category: string | null;
}

export default function GalleryPage() {
  const [images, setImages] = useState<Image[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState<Image | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  useEffect(() => {
    const fetchImages = async () => {
      try {
        const res = await api.get("/images?section=gallery");
        setImages(res.data);
      } catch (error) {
        console.error("Error fetching gallery images:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchImages();
  }, []);

  // ✅ Get unique categories (ignore null)
  const categories = useMemo(() => {
    const unique = new Set(
      images
        .map((img) => img.category)
        .filter((cat): cat is string => Boolean(cat))
    );
    return ["All", ...Array.from(unique)];
  }, [images]);

  // ✅ Filter images based on selected category
  const filteredImages = useMemo(() => {
    if (selectedCategory === "All") return images;
    return images.filter((img) => img.category === selectedCategory);
  }, [images, selectedCategory]);

  // ✅ Group filtered images by category (safe fallback)
  const groupedImages = useMemo(() => {
    return filteredImages.reduce<Record<string, Image[]>>((acc, image) => {
      const key = image.category || "Uncategorized";

      if (!acc[key]) {
        acc[key] = [];
      }

      acc[key].push(image);
      return acc;
    }, {});
  }, [filteredImages]);

  if (loading) {
    return (
      <section className="py-20 bg-[#faf9f6]">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-center min-h-[400px]">
          <Loader2 className="w-8 h-8 animate-spin text-[#0f172a]" />
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 bg-[#faf9f6]">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-6 mb-12 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#d4a853]/10 text-[#d4a853] text-sm font-medium mb-6">
          <ImageIcon className="w-4 h-4" />
          Our Moments
        </div>

        <h1 className="text-4xl md:text-5xl font-display font-bold text-[#0f172a] mb-4">
          Photo <span className="text-[#d4a853]">Gallery</span>
        </h1>

        <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-8">
          Capturing memories and milestones from our campus life and events.
        </p>

        {/* ✅ Category Dropdown (only if categories exist) */}
        {categories.length > 1 && (
          <div className="max-w-xs mx-auto">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full border px-4 py-2 rounded-lg bg-white shadow-sm"
            >
              {categories.map((cat) => (
  <option key={cat} value={cat}>
    {CATEGORY_LABELS[cat] || cat}
  </option>
))}
            </select>
          </div>
        )}
      </div>

      <div className="max-w-7xl mx-auto px-6 space-y-16">
        {Object.keys(groupedImages).length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl border border-slate-200">
            <ImageIcon className="w-12 h-12 text-slate-300 mx-auto mb-4" />
            <p className="text-slate-500">No images available at the moment.</p>
          </div>
        ) : (
          Object.entries(groupedImages).map(([category, images]) => (
            <div key={category}>
              {/* Section Title (Hide if All selected) */}
              {selectedCategory === "All" && (
                <h2 className="text-3xl font-display font-bold text-[#0f172a] mb-8 border-b pb-4">
  {CATEGORY_LABELS[category] || category}
</h2>
              )}

              {/* Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {images.map((image) => (
                  <div
                    key={image.id}
                    onClick={() => setSelectedImage(image)}
                    className="group relative aspect-square rounded-2xl overflow-hidden cursor-pointer bg-slate-100"
                  >
                    <img
                      src={`${BASE_URL}${image.url}`}
                      alt={image.caption || "Gallery image"}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />

                    {/* Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="absolute bottom-0 left-0 right-0 p-4">
                        <p className="text-white font-medium truncate">
                          {image.caption || "Untitled"}
                        </p>
                      </div>

                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                        <div className="w-12 h-12 rounded-full bg-[#d4a853] flex items-center justify-center">
                          <ZoomIn className="w-5 h-5 text-[#0f172a]" />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-[#0f172a]/95 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-6 right-6 p-2 rounded-full bg-white/10 hover:bg-white/20"
            onClick={() => setSelectedImage(null)}
          >
            <X className="w-6 h-6 text-white" />
          </button>

          <div
            className="max-w-5xl max-h-[90vh] relative"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={`${BASE_URL}${selectedImage.url}`}
              alt={selectedImage.caption || "Gallery image"}
              className="max-w-full max-h-[85vh] object-contain rounded-lg"
            />

            {selectedImage.caption && (
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-[#0f172a] to-transparent rounded-b-lg">
                <p className="text-white text-center font-medium">
                  {selectedImage.caption}
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}