import Gallery from './Gallery.jsx';

export default function Page() {
  return (
    <div className="Page">
      <div className="gallery-card">
        <Gallery />
      </div>
      <div className="gallery-card">
        <Gallery />
      </div>
    </div>
  );
}
