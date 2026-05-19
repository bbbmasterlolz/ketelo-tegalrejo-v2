import { useInView } from '../hooks/useFirestoreData';

export default function Activities({ agenda }) {
  const [ref, isInView] = useInView();

  const fmtDate = (dateStr) => {
    if (!dateStr) return null;
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return null;
    return {
      day: d.getDate(),
      month: d.toLocaleDateString('id-ID', { month: 'short' }).toUpperCase(),
      full: d.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }),
    };
  };

  const renderDateBadge = (item) => {
    const date = fmtDate(item.tanggal);
    if (!date) {
      return (
        <div className="activity-card__date">
          <span className="activity-card__day">📅</span>
        </div>
      );
    }
    return (
      <div className="activity-card__date">
        <span className="activity-card__day">{date.day}</span>
        <span className="activity-card__month">{date.month}</span>
      </div>
    );
  };

  const renderDateText = (item) => {
    const date = fmtDate(item.tanggal);
    if (!date) return item.tanggal || '-';
    return date.full;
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
              {renderDateBadge(item)}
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
                  <span className="activity-card__full-date">{renderDateText(item)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
