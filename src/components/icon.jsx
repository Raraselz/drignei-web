export default function Icon({ href, src, alt, onEdit }) {
  const tileSize = "min(20vw, 100vh / 7)";
  const imageSize = "calc(min(20vw, 100vh / 7) / 2)"; // half size

  return (
    <div
      style={{ flex: "0 0 auto", width: tileSize, height: tileSize, overflow: "visible" }}
      className="group relative select-none cursor-pointer flex items-center justify-center bg-gray-800/20 border border-gray-600 rounded-lg opacity-80 hover:opacity-100"
    >
      <button
        type="button"
        aria-label={`Edit ${alt}`}
        className="absolute text-xs top-1 right-1 p-1 bg-gray-800/50 text-white rounded hidden group-hover:block group-focus-within:block pointer-coarse:block transition-colors hover:bg-gray-700 z-20"
        onClick={onEdit}
      >
        ...
      </button>
      {/* An empty bookmark has no href, so it is not clickable */}
      <a
        href={href || undefined}
        target="_blank"
        rel="noreferrer"
        className="absolute inset-0 flex items-center justify-center z-10"
      >
        <div
          className="transition-transform duration-200 group-hover:scale-125"
          style={{ width: imageSize, height: imageSize }}
        >
          {src && <img src={src} alt={alt} className="w-full h-full object-contain" />}
        </div>
      </a>
    </div>
  );
}
