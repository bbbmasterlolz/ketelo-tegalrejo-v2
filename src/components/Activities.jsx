import { useInView } from '../hooks/useFirestoreData';

export default function Activities({ agenda }) {
  const [ref, isInView] = useInView();

  const formatDate = (dateStr) => {
    try {
      const date = new Date(dateStr);
      return date.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
    } catch {
      return dateStr;
    }
  };

  const getMonth = (dateStr) => {
    try {
      const date = new Date(dateStr);
      return date.toLocaleDateString('id-ID', { month: 'short' }).toUpperCase();
    } catch {
      return '';
    }
  };

  const getDay = (dateStr) => {
    try {
      return new Date(dateStr).getDate();
    } catch {
      return '';
    }
  };

  return (
    <section className="activities" id="kegiatan">
      <div className={`activities__container ${isInView ? 'animate-in' : ''}`} ref={ref}>
        <div className="section-header">
          <p className="section-header__label">Agenda & Kegiatan</p>
          <h2 className="section-header__title">Jadwal Kegiatan</h2>
          <div className="section-header__line" />
        </div>

        <div className="activities__timeline">
          {agenda.map((item, i) => (
            <div className="activity-card" key={item.id || i} style={{ animationDelay: `${i * 0.1}s` }}>
              <div className="activity-card__date">
                <span className="activity-card__day">{getDay(item.tanggal)}</span>
                <span className="activity-card__month">{getMonth(item.tanggal)}</span>
              </div>
              <div className="activity-card__line" />
              <div className="activity-card__content">
                <h3>{item.judul}</h3>
                <p className="activity-card__desc">{item.deskripsi}</p>
                <div className="activity-card__meta">
                  <span className="activity-card__location">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                    {item.lokasi}
                  </span>
                  <span className="activity-card__full-date">{formatDate(item.tanggal)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
