import React, { useEffect, forwardRef } from 'react';
import { Button } from 'react-bootstrap';

const SearchForm = forwardRef(({ searchTerm, setSearchTerm, onFocusClick, onResetClick }, ref) => {
  // 최초 진입 시 자동 포커스 기능
  useEffect(() => {
    if (ref && ref.current) {
      ref.current.focus();
    }
  }, [ref]);

  return (
    <div className="d-flex gap-2">
      <input
        ref={ref}
        type="text"
        placeholder="학습 항목 검색"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="form-control py-2 px-3"
        style={{ borderRadius: '8px', border: '1px solid #ced4da' }}
      />
      <Button
        variant="outline-secondary"
        className="text-nowrap px-3"
        style={{ borderRadius: '8px', fontSize: '0.95rem' }}
        onClick={onFocusClick}
      >
        검색창으로 이동
      </Button>
      <Button
        variant="outline-secondary"
        className="text-nowrap px-3"
        style={{ borderRadius: '8px', fontSize: '0.95rem' }}
        onClick={onResetClick}
      >
        초기화
      </Button>
    </div>
  );
});

SearchForm.displayName = 'SearchForm';

export default SearchForm;
