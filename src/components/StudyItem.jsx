import React from 'react';
import { Button } from 'react-bootstrap';

const StudyItem = React.memo(({ item, isFavorite, toggleFavorite }) => {
  return (
    <div className="card p-4 bg-white shadow-sm" style={{ borderRadius: '16px', border: '1px solid #e9ecef' }}>
      {/* 가로 배치를 위한 Flexbox 적용 */}
      <div className="d-flex justify-content-between align-items-center">
        {/* 왼쪽 텍스트 정보 영역 */}
        <div className="text-start">
          {/* 1. 타이틀 */}
          <h3 className="fw-bold mb-2" style={{ fontSize: '1.5rem' }}>
            {item.title}
          </h3>

          {/* 2. 설명 */}
          <p className="mb-2 text-dark">{item.desc}</p>

          {/* 3. 분류 및 난이도 상세 정보 */}
          <div className="text-muted" style={{ fontSize: '0.9rem' }}>
            <span>분류: {item.category}</span>
            <span className="mx-2">/</span>
            <span>난이도: {item.level}</span>
          </div>
        </div>

        {/* 오른쪽 즐겨찾기 버튼 영역 */}
        <div className="ms-3">
          <Button
            variant="outline-dark"
            className="py-2 px-3 text-nowrap hover-btn"
            // style={{
            //   borderRadius: '10px',
            //   fontSize: '1rem',
            //   borderColor: '#ced4da',
            //   color: '#495057',
            // }}
            onClick={() => toggleFavorite(item.id)}
          >
            {isFavorite ? '★ 즐겨찾기 해제' : '☆ 즐겨찾기'}
          </Button>
        </div>
      </div>
    </div>
  );
});

StudyItem.displayName = 'StudyItem';

export default StudyItem;
