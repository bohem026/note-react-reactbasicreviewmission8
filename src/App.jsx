import { useState, useMemo, useEffect, useCallback, useRef } from 'react';
import initialData from './data/data.json';
import { SearchForm } from './components/SearchForm';
import CategoryFilter from './components/CategoryFilter';
import StudySummary from './components/StudySummary';
import StudyList from './components/StudyList';
import { Button } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

function App() {
  const [items, setItems] = useState(initialData);
  const [keyword, setKeyword] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [favoriteIds, setFavoriteIds] = useState([]);
  const [favoriteOnly, setFavoriteOnly] = useState(false);

  const renderCount = useRef(0);
  renderCount.current += 1;
  const searchInputRef = useRef(null);

  const filteredData = useMemo(() => {
    return items.filter((item) => {
      /**검색 조건 */
      const matchesSearch = item.title.toLowerCase().includes(keyword.toLowerCase());
      /**카테고리 조건 */
      const matchesCategory =
        selectedCategory === 'all' || item.category === selectedCategory || item.level === selectedCategory;
        /**즐겨찾기 조건 */
        const matchesFavorite = !favoriteOnly || favoriteIds.includes(item.id);
        return matchesSearch && matchesCategory && matchesFavorite;
      });
    }, [items, keyword, selectedCategory, favoriteOnly, favoriteIds]);
    
    const summary = useMemo(() => {
      return {
      total: items.length,
      visible: filteredData.length,
      favorite: favoriteIds.length,
    };
  }, [items, filteredData, favoriteIds]);
  
  const categories = useMemo(() => {
    const categoriesExceptAll = items.map((item) => item.category);
    const levelsExceptAll = items.map((item) => item.level);
    return ['all', ...new Set([...categoriesExceptAll, ...levelsExceptAll])];
  }, [items]);
  
  const levels = useMemo(() => {
    const levelsExceptAll = items.map((item) => item.level);
    return ['all', ...new Set(levelsExceptAll)];
  }, [items]);
  
  const handleFocusSearch = () => {
    if (searchInputRef && searchInputRef.current) searchInputRef.current.focus();
  };

  const handleResetSearch = useCallback(() => {
    setKeyword('');
    setSelectedCategory('all');
    setFavoriteOnly(false);
    if (searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, []);

  const handleToggleFavorite = useCallback((id) => {
    setFavoriteIds((prev) => (prev.includes(id) ? prev.filter((itemId) => itemId !== id) : [...prev, id]));
  }, []);

  return (
    <div className="container my-5" style={{ maxWidth: '960px' }}>
      <div className="card shadow-sm p-5" style={{ borderRadius: '16px', border: '1px solid #DFE3EA' }}>
        <div className="text-center mb-5">
          <small className="text-primary fw-bold" style={{ fontSize: '1rem' }}>
            React Basic Review Mission 8
          </small>
          <h1 className="fw-bold m-3">React Hooks 학습 목록 관리</h1>
          <p>useState, useMemo, useCallback, useRef를 활용한 복습 미션입니다.</p>
        </div>

        <div className="d-flex flex-column gap-4">
          {/* 1. 검색 영역 */}
          <div>
            <h5 className="fw-bold mb-2">검색</h5>
            <SearchForm
              ref={searchInputRef}
              keyword={keyword}
              setKeyword={setKeyword}
              onFocusClick={handleFocusSearch}
              onResetClick={handleResetSearch}
            />
          </div>

          {/* 2. 카테고리 필터 영역 */}
          <div>
            <h5 className="fw-bold mb-2">카테고리 필터</h5>
            <CategoryFilter
              categories={categories}
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
            />
          </div>

          {/* 3. 즐겨찾기 필터 버튼 */}
          <div>
            <Button variant="outline-dark" className="hover-btn" onClick={() => setFavoriteOnly((prev) => !prev)}>
              {favoriteOnly ? '전체 항목 보기' : '즐겨찾기만 보기'}
            </Button>
          </div>

          {/* 4. 통계 정보 영역 */}
          <StudySummary summary={summary} renderCount={renderCount.current} />

          {/* 5. 학습 목록 영역 */}
          <div className="mt-2">
            <h5 className="fw-bold mb-3">학습 목록</h5>
            <hr className="mb-4" style={{ borderColor: '#DFE3EA' }} />
            <StudyList items={filteredData} favoriteIds={favoriteIds} handleToggleFavorite={handleToggleFavorite} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
