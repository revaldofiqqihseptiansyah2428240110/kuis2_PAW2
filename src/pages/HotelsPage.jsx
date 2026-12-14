import { useEffect, useState } from 'react';
import api from '@/api/axios';

const HOTEL_PHOTOS = [
  'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=800&q=80',
];

export default function HotelsPage() {
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchHotels = async () => {
      try {
        const res = await api.get('/hotels');
        const list = Array.isArray(res.data) ? res.data : res.data.data || [];
        setHotels(list);
      } catch (err) {
        setError('Gagal mengambil data hotel. Pastikan backend berjalan di port 3000.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchHotels();
  }, []);

  if (loading) return <div className="info-box">Memuat data hotel...</div>;
  if (error) return <div className="info-box">{error}</div>;

  return (
    <section>
      <div className="page-bar">
        <div>
          <h1 className="page-title">Daftar Hotel</h1>
          <p className="page-count">{hotels.length} properti terdaftar</p>
        </div>
      </div>

      {hotels.length === 0 ? (
        <div className="info-box">Belum ada data hotel tersimpan.</div>
      ) : (
        <div className="card-grid">
          {hotels.map((hotel, index) => (
            <article key={hotel._id} className="clean-card">
              <div className="card-photo">
                <img
                  src={HOTEL_PHOTOS[index % HOTEL_PHOTOS.length]}
                  alt={hotel.nama}
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
                <span className="photo-badge badge-star">★ {hotel.bintang} Bintang</span>
              </div>

              <div className="card-body">
                <h2 className="card-title">{hotel.nama}</h2>
                <p className="card-desc">{hotel.alamat}</p>

                <div className="card-footer">
                  <span className="meta-sub">Telepon</span>
                  <span className="price-text" style={{ fontSize: '13.5px' }}>
                    {hotel.noHp || '-'}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}