import { memo } from 'react';
import { Button } from 'react-bootstrap';

const StudyItem = memo(({ item, isFavorite, onToggleFavorite }) => {
  console.log(`${item.title} 렌더링`);

  return (
    <div className="card p-4 bg-white shadow-sm" style={{ borderRadius: '16px', border: '1px solid #DFE3EA' }}>
      <div className="d-flex justify-content-between align-items-center">
        <div>
          <h3 className="fw-bold mb-2" style={{ fontSize: '1.5rem' }}>
            {item.title}
          </h3>

          <p className="mb-1">{item.desc}</p>
          
          <div className="text-muted" style={{ fontSize: '0.9rem' }}>
            <span>분류: {item.category}</span>
            <span className="mx-2">/</span>
            <span>난이도: {item.level}</span>
          </div>
        </div>
        <div className="ms-3">
          <Button
            variant="outline-dark"
            className="py-2 px-3 text-nowrap hover-btn"
            onClick={() => onToggleFavorite(item.id)}
          >
            {isFavorite ? '★ 즐겨찾기 해제' : '☆ 즐겨찾기'}
          </Button>
        </div>
      </div>
    </div>
  );
});

export default StudyItem;
