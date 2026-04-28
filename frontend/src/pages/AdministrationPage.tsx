import { useEffect, useState } from "react";
import { getImages, type Image } from "@/api/public";

export default function AdministrationPage() {
  const [images, setImages] = useState<Image[]>([]);

  useEffect(() => {
    const fetchImages = async () => {
      try {
        // Fetch ONLY administration section images
        const res = await getImages("administration");
        setImages(res.data);
      } catch (err) {
        console.error("Error fetching images:", err);
      }
    };

    fetchImages();
  }, []);

  return (
    <section className="py-24 bg-[#f5f6f7]">
      {/* Header */}
      <div className="max-w-5xl mx-auto px-6 text-center mb-20">
        <h1 className="text-4xl md:text-5xl font-display font-semibold text-[#0f172a] mb-4">
          Administration
        </h1>
        <p className="text-lg text-slate-500">
          Meet the leadership team guiding our institution forward.
        </p>
      </div>

      {/* Centered Cards Container */}
      <div className="flex justify-center">
        <div className="grid md:grid-cols-2 gap-16 max-w-4xl">
          {images.map((img) => (
            <div
              key={img.id}
              className="bg-white rounded-xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden text-center"
            >
              {/* Image */}
              <div className="h-[340px] overflow-hidden">
                <img
                  src={`https://jntuk-cair-website.onrender.com${img.url}`}
                  alt={img.caption || "Administration"}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Text */}
              <div className="py-6 px-4">
                {/* Line 1 — Name */}
                <h3 className="text-xl font-semibold text-[#0f172a] mb-2">
                  {img.caption}
                </h3>

                {/* Line 2 — Designation */}
                <p className="text-slate-600">
                  {img.category}
                </p>

                {/* Line 3 — Same Designation (as per your layout) */}
                <p className="text-slate-600">
                  {img.category}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {images.length === 0 && (
        <div className="text-center mt-12 text-slate-500">
          No administration data available.
        </div>
      )}
    </section>
  );
}