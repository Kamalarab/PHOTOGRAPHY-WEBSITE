const images = [
  { id: 1, src: 'https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=600&h=400&fit=crop', alt: 'Landscape photography', category: 'Landscape' },
  { id: 2, src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=400&fit=crop', alt: 'Portrait photography', category: 'Portrait' },
  { id: 3, src: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=600&h=400&fit=crop', alt: 'Wedding photography', category: 'Wedding' },
  { id: 4, src: 'https://images.unsplash.com/photo-1554048612-b6a482bc67e5?w=600&h=400&fit=crop', alt: 'Nature photography', category: 'Nature' },
  { id: 5, src: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=600&h=400&fit=crop', alt: 'Sunset landscape', category: 'Landscape' },
  { id: 6, src: 'https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?w=600&h=400&fit=crop', alt: 'City photography', category: 'Urban' },
  { id: 7, src: 'https://images.unsplash.com/photo-1493863641943-9b68992a8d07?w=600&h=400&fit=crop', alt: 'Architecture photography', category: 'Urban' },
  { id: 8, src: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600&h=400&fit=crop', alt: 'Event photography', category: 'Event' },
]

function Gallery() {
  return (
    <section className="gallery-section" id="gallery">
      <div className="section-header">
        <h2>Our Gallery</h2>
        <p>Explore our collection of stunning photographs</p>
      </div>
      <div className="gallery-grid">
        {images.map((img) => (
          <div key={img.id} className="gallery-item">
            <img src={img.src} alt={img.alt} loading="lazy" />
            <div className="gallery-overlay">
              <span className="gallery-category">{img.category}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Gallery
