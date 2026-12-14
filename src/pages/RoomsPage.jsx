import { useEffect, useState } from 'react';
import api from '@/api/axios';

const ROOM_PHOTOS = {
  standar:
    'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=800&q=80',
  deluxe:
    'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80',
  suite:
    'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80',
};

export default function RoomsPage() {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [tipeFilter, setTipeFilter] = useState('semua');

  useEffect(() => {
    const fetchRooms = async () => {
      try {
        const res = await api.get('/rooms');
        const list = Array.isArray(res.data) ? res.data : res.data.data || [];
        setRooms(list);
      } catch (err) {
        setError('Gagal mengambil data kamar. Pastikan backend berjalan di port 3000.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchRooms();
  }, []);

  const filteredRooms =
    tipeFilter === 'semua' ? rooms : rooms.filter((r) => r.tipe === tipeFilter);

  if (loading) return <div className="info-box">Memuat data kamar...</div>;
  if (error) return <div className="info-box">{error}</div>;

  return (
    <section>
      <div className="page-bar">
        <div>
          <h1 className="page-title">Daftar Kamar</h1>
          <p className="page-count">{filteredRooms.length} unit tersedia di katalog</p>
        </div>

        <div className="filter-row">
          {['semua', 'standar', 'deluxe', 'suite'].map((tipe) => (
            <button
              key={tipe}
              type="button"
              className={`filter-tab ${tipeFilter === tipe ? 'active' : ''}`}
              onClick={() => setTipeFilter(tipe)}
              style={{ textTransform: 'capitalize' }}
            >
              {tipe === 'semua' ? 'Semua' : tipe}
            </button>
          ))}
        </div>
      </div>

      {filteredRooms.length === 0 ? (
        <div className="info-box">Belum ada data kamar untuk kategori ini.</div>
      ) : (
        <div className="card-grid">
          {filteredRooms.map((room) => {
            const hotelName =
              typeof room.hotel === 'object' ? room.hotel?.nama : room.hotel || '-';
            const fasilitasText =
              room.fasilitas && room.fasilitas.length > 0
                ? room.fasilitas.map((f) => `${f.nama} (${f.jumlah})`).join(' · ')
                : 'Fasilitas standar';

            return (
              <article key={room._id} className="clean-card">
                <div className="card-photo">
                  <img
                    src={ROOM_PHOTOS[room.tipe] || ROOM_PHOTOS.standar}
                    alt={`Kamar ${room.nomorKamar}`}
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                  <span className={`photo-badge ${room.tersedia ? 'badge-ready' : 'badge-full'}`}>
                    {room.tersedia ? 'Tersedia' : 'Terisi'}
                  </span>
                </div>

                <div className="card-body">
                  <div className="card-meta">
                    <span className="meta-sub">{hotelName}</span>
                    <span className="type-pill">{room.tipe}</span>
                  </div>

                  <h2 className="card-title">Kamar {room.nomorKamar}</h2>
                  <p className="card-desc">{fasilitasText}</p>

                  <div className="card-footer">
                    <span className="price-text">
                      Rp {Number(room.hargaPerMalam).toLocaleString('id-ID')}{' '}
                      <span className="price-unit">/ malam</span>
                    </span>
                    <span className="capacity-text">{room.kapasitas} tamu</span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}