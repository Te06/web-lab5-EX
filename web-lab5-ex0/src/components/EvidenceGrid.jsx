import React from 'react';
import { EvidenceCard } from './EvidenceCard.jsx';

export function EvidenceGrid({ clips, page, onPageChange, pageSize = 6 }) {
  const totalPages = Math.ceil(clips.length / pageSize) || 1;
  const startIdx = (page - 1) * pageSize;
  const visibleItems = clips.slice(startIdx, startIdx + pageSize);

  return (
    <div className="evidence-container">
      {visibleItems.length ? (
        <ul className="evidence-grid">
          {visibleItems.map((clip) => <EvidenceCard key={clip._id} clip={clip} />)}
        </ul>
      ) : (
        <p>Chưa có clip.</p>
      )}
      <nav className="pagination" aria-label="Phân trang clip">
        <button
          type="button"
          disabled={page <= 1}
          onClick={() => onPageChange((currentPage) => Math.max(1, currentPage - 1))}
        >
          Trang trước
        </button>
        <span aria-live="polite">Trang {page} / {totalPages}</span>
        <button
          type="button"
          disabled={page >= totalPages}
          onClick={() => onPageChange((currentPage) => Math.min(totalPages, currentPage + 1))}
        >
          Trang sau
        </button>
      </nav>
    </div>
  );
}
