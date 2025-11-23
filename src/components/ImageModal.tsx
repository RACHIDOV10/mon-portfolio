import { X } from "lucide-react";

export default function ImageModal({
  image,
  alt,
  onClose,
}: {
  image: string;
  alt: string;
  onClose: () => void;
}) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="relative max-w-3xl w-full"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute -top-3 -right-3 z-50 rounded-full bg-white p-2 shadow"
        >
          <X className="h-5 w-5" />
        </button>

        <img
          src={image}
          alt={alt}
          className="w-full rounded-xl shadow-lg object-contain"
        />
      </div>
    </div>
  );
}
