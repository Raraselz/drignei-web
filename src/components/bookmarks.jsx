import Icon from "./icon"

function Bookmarks({ bookmarks, onEdit }) {
  return (
    <div style={{
      maxWidth: "90vw",
    }} className="mt-5 mb-10 flex items-center gap-4 flex-wrap justify-center px-5 py-3 ">
      {bookmarks.map((bookmark, index) => (
        <Icon key={index} href={bookmark.href} src={bookmark.src} alt={bookmark.alt} onEdit={() => onEdit(index)} />
      ))}
    </div>
  )
}

export default Bookmarks
