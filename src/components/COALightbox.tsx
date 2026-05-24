import { X } from "lucide-react";

interface COALightboxProps {
  src: string;
  caption: string;
  onClose: () => void;
}

const COALightbox = ({ src, caption, onClose }: COALightboxProps) => (
  <div
    className="fixed inset-0 z-50 bg-foreground/80 flex items-center justify-center p-4"
    onClick={onClose}
  >
    <button
      className="absolute top-4 right-4 p-2 bg-background rounded-full shadow-lg hover:bg-muted transition-colors"
      onClick={onClose}
      aria-label="Close"
    >
      <X className="h-6 w-6" />
    </button>
    <div
      className="relative inline-block select-none"
      onClick={(e) => e.stopPropagation()}
      onContextMenu={(e) => e.preventDefault()}
    >
      <img
        src={src}
        alt={`COA - ${caption}`}
        className="max-h-[90vh] max-w-full rounded-lg shadow-2xl pointer-events-none"
        draggable={false}
      />
    </div>
  </div>
);

export default COALightbox;
