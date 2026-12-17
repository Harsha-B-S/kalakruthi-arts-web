import { useEffect, useState } from 'react'
import { client, urlFor } from './sanityClient'
import './App.css'

function App() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const whatsappNumber = '919535965916' // Replace with your friend's number later

  useEffect(() => {
    client
      .fetch(`*[_type == "product" && inStock == true] | order(_createdAt desc)`)
      .then((data) => {
        setProducts(data)
        setLoading(false)
      })
      .catch((err) => {
        console.error('Sanity fetch error:', err)
        setLoading(false)
      })
  }, [])

  const formatPrice = (price) => {
    if (!price && price !== 0) return ''
    return `₹${Number(price).toLocaleString('en-IN')}`
  }

  return (
    <div className="royal-page">
      <header className="royal-header">
        <div className="royal-header-inner">
          <span className="royal-kicker">✦ HERITAGE WOODCRAFT STUDIO ✦</span>
          <h1>Kalakruthi Arts</h1>
          <div className="gold-divider">
            <span>◆</span>
          </div>
          <p className="royal-subtitle">
            Bespoke Hand-Carved Sculptures, Temple Chariots &amp; Royal Timber Creations
          </p>
        </div>
      </header>

      <main className="catalog">
        <div className="section-heading">
          <span>Curated Showcase</span>
          <h2>Signature Creations</h2>
        </div>

        {loading ? (
          <p className="status-msg">Unveiling the collection...</p>
        ) : products.length === 0 ? (
          <p className="status-msg">No pieces on display right now.</p>
        ) : (
          <div className="grid">
            {products.map((item) => {
              const priceText = formatPrice(item.price)
              const message = encodeURIComponent(
                `Namaste! I would like to inquire about "${item.title}"${priceText ? ` (${priceText})` : ''} from Kalakruthi Arts.`
              )
              return (
                <article key={item._id} className="card">
                  <div className="card-media">
                    {item.image && (
                      <img
                        src={urlFor(item.image).width(700).url()}
                        alt={item.title}
                      />
                    )}
                    {item.woodType && <span className="wood-badge">{item.woodType}</span>}
                  </div>

                  <div className="card-body">
                    <h2>{item.title}</h2>
                    {item.dimensions && (
                      <p className="meta">Dimensions: {item.dimensions}</p>
                    )}
                    <div className="card-footer-row">
                      {priceText && <p className="price">{priceText}</p>}
                      <a
                        href={`https://wa.me/${whatsappNumber}?text=${message}`}
                        target="_blank"
                        rel="noreferrer"
                        className="whatsapp-btn"
                      >
                        Inquire on WhatsApp
                      </a>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        )}
      </main>

      <footer className="royal-footer">
        <p>Kalakruthi Arts • Timeless Handcrafted Wood Art</p>
      </footer>
    </div>
  )
}

export default App