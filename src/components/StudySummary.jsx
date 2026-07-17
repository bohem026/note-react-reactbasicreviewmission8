import React from 'react';

export default function StudySummary({ summary, renderCount }) {
  return (
    <div
      className="py-3 px-4 d-flex justify-content-around"
      style={{ backgroundColor: '#F7F8FC', borderRadius: '8px' }}
    >
      <div>
        전체 항목: <strong className="fw-bold">{summary.total}개</strong>
      </div>
      <div>
        현재 표시: <strong className="fw-bold">{summary.visible}개</strong>
      </div>
      <div>
        즐겨찾기: <strong className="fw-bold">{summary.favorite}개</strong>
      </div>
      <div>
        App 렌더링 횟수: <strong className="fw-bold">{renderCount}회</strong>
      </div>
    </div>
  );
}
