import { useEffect } from 'react';
import { Button } from 'react-bootstrap';

export const SearchForm = ({ keyword, setKeyword, onFocusClick, onResetClick }, searchInputRef) => {
  useEffect(() => {
    if (searchInputRef && searchInputRef.current) {
      onFocusClick();
    }
  }, [searchInputRef]);

  return (
    <div className="d-flex gap-2">
      <input
        ref={searchInputRef}
        type="text"
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
        placeholder="학습 항목 검색"
        className="form-control py-2 px-3"
        style={{ borderRadius: '8px', border: '1px solid #CBD1DC' }}
      />
      <Button
        variant="outline-secondary"
        className="text-nowrap px-3"
        style={{ borderRadius: '8px' }}
        onClick={onFocusClick}
      >
        검색창으로 이동
      </Button>
      <Button
        variant="outline-secondary"
        className="text-nowrap px-3"
        style={{ borderRadius: '8px' }}
        onClick={onResetClick}
      >
        초기화
      </Button>
    </div>
  );
};
