import { useState } from "react";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { Play, X } from "lucide-react";
import transformation1 from "@/assets/transformation1.jpg";
import transformation2 from "@/assets/transformation2.jpg";
import transformation3 from "@/assets/transformation3.jpg";
import transformation4 from "@/assets/transformation4.jpg";
import transformation5 from "@/assets/transformation5.jpg";
import transformation6 from "@/assets/transformation6.jpg";
import transformation7 from "@/assets/transformation7.jpg";
import hairpatch1 from "@/assets/hairpatch1.jpg";
import hairpatch2 from "@/assets/hairpatch2.jpg";

const images = [
  { src: transformation1, label: "Curly Hair Transformation" },
  { src: transformation2, label: "Hair Patch Fitting" },
  { src: transformation3, label: "Hair Patch Application" },
  { src: transformation4, label: "Before & After Transformation" },
  { src: transformation5, label: "Hair Patch Result" },
  { src: transformation6, label: "Happy Client" },
  { src: transformation7, label: "Complete Makeover" },
  { src: hairpatch1, label: "Premium Hair Patch" },
  { src: hairpatch2, label: "Natural Hair Patch" },
];

const videos = [
  { src: "/videos/transformation1.mp4", label: "Hair Transformation" },
  { src: "/videos/transformation2.mp4", label: "Hair Styling" },
  { src: "/videos/transformation3.mp4", label: "Hair Patch Result" },
  { src: "/videos/transformation4.mp4", label: "Complete Makeover" },
  { src: "/videos/transformation5.mp4", label: "Styling Process" },
  { src: "/videos/transformation6.mp4", label: "Hair Patch Fitting" },
];

const GallerySection = () => {
  const { ref, isVisible } = useScrollReveal();
  const [lightbox, setLightbox] = useState<{ type: "image" | "video"; src: string } | null>(null);
  const [tab, setTab] = useState<"photos" | "videos">("photos");

  return (
    <section id="gallery" className="py-24 bg-secondary">
      <div ref={ref} className="container mx-auto px-4">
        <div className="text-center mb-12">
          <p className={`font-body text-sm tracking-[0.2em] uppercase text-primary mb-4 transition-all duration-700 ${isVisible ? "opacity-100" : "opacity-0"}`}>
            Gallery
          </p>
          <h2 className={`font-display text-3xl md:text-5xl font-bold text-secondary-foreground transition-all duration-700 delay-100 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
            Hair <span className="text-primary italic">Transformations</span>
          </h2>
        </div>

        <div className="flex justify-center gap-4 mb-12">
          {(["photos", "videos"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`font-body text-sm uppercase tracking-wider px-6 py-2.5 rounded-full transition-all duration-300 ${
                tab === t
                  ? "bg-primary text-primary-foreground"
                  : "border border-primary/30 text-primary hover:border-primary"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {tab === "photos" && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {images.map((img, i) => (
              <div
                key={i}
                onClick={() => setLightbox({ type: "image", src: img.src })}
                className={`group relative rounded-xl overflow-hidden cursor-pointer transition-all duration-700 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <img
                  src={img.src}
                  alt={img.label}
                  className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-secondary/0 group-hover:bg-secondary/50 transition-all duration-500 flex items-end">
                  <p className="font-body text-sm text-secondary-foreground p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                    {img.label}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === "videos" && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {videos.map((vid, i) => (
              <div
                key={i}
                onClick={() => setLightbox({ type: "video", src: vid.src })}
                className={`group relative rounded-xl overflow-hidden cursor-pointer bg-charcoal-light aspect-video flex items-center justify-center transition-all duration-700 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <video src={vid.src} className="w-full h-full object-cover" muted preload="metadata" />
                <div className="absolute inset-0 bg-secondary/40 flex items-center justify-center group-hover:bg-secondary/20 transition-all duration-300">
                  <div className="w-16 h-16 rounded-full bg-primary/90 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Play className="w-6 h-6 text-primary-foreground ml-1" />
                  </div>
                </div>
                <p className="absolute bottom-4 left-4 font-body text-sm text-secondary-foreground">{vid.label}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-secondary/90 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setLightbox(null)}
        >
          <button className="absolute top-6 right-6 text-secondary-foreground hover:text-primary transition-colors">
            <X className="w-8 h-8" />
          </button>
          <div className="max-w-4xl w-full max-h-[85vh]" onClick={(e) => e.stopPropagation()}>
            {lightbox.type === "image" ? (
              <img src={lightbox.src} alt="Transformation" className="w-full h-auto max-h-[85vh] object-contain rounded-lg" />
            ) : (
              <video src={lightbox.src} controls autoPlay className="w-full h-auto max-h-[85vh] rounded-lg" />
            )}
          </div>
        </div>
      )}
    </section>
  );
};

export default GallerySection;
