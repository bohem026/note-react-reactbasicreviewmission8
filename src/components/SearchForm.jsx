import { useEffect } from 'react';
import { Button } from 'react-bootstrap';

export const SearchForm = ({ keyword, setKeyword, handleFocusSearch, handleResetSearch, ref }) => {
  return (
    <div className="d-flex gap-2">
      <input
        ref={ref}
        type="text"
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
        placeholder="학습 항목 검색"
        className="form-control py-2 px-3"
        style={{ borderRadius: '8px', border: '1px solid #CBD1DC' }}
      />
      <Button
        variant="outline-dark"
        className="text-nowrap px-3"
        style={{ borderRadius: '8px' }}
        onClick={handleFocusSearch}
      >
        검색창으로 이동
      </Button>
      <Button
        variant="outline-dark"
        className="text-nowrap px-3"
        style={{ borderRadius: '8px' }}
        onClick={handleResetSearch}
      >
        초기화
      </Button>
    </div>
  );
};
