import { useState, useMemo, useCallback, useRef } from 'react';
import initialData from './data/data.json';
import SearchForm from './components/SearchForm';
import CategoryFilter from './components/CategoryFilter';
import StudySummary from './components/StudySummary';
import StudyList from './components/StudyList';
import { Button } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

function App() {
  const [items, setItems] = useState(initialData);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [favoriteIds, setFavoriteIds] = useState([]);
  const [favoriteOnly, setFavoriteOnly] = useState(false);

  // useRef를 활용한 렌더링 횟수 측정 및 검색창 자동 포커스용 Ref
  const renderCount = useRef(0);
  renderCount.current += 1;
  const searchInputRef = useRef(null);

  // 검색창으로 이동 함수
  const focusSearchInput = useCallback(() => {
    if (searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, []);

  // 초기화 함수
  const handleReset = useCallback(() => {
    setSearchTerm('');
    setSelectedCategory('all');
    setFavoriteOnly(false);
    if (searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, []);

  // 즐겨찾기 등록/해제 토글 함수
  const toggleFavorite = useCallback((id) => {
    setFavoriteIds((prev) => (prev.includes(id) ? prev.filter((itemId) => itemId !== id) : [...prev, id]));
  }, []);

  // 미션 3: useMemo로 필터링 결과 계산
  const filteredData = useMemo(() => {
    return items.filter((item) => {
      const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
      const matchesFavorite = !favoriteOnly || favoriteIds.includes(item.id);
      return matchesSearch && matchesCategory && matchesFavorite;
    });
  }, [items, searchTerm, selectedCategory, favoriteOnly, favoriteIds]);

  // 미션 3 추가: 통계 정보 useMemo 계산
  const summary = useMemo(() => {
    return {
      total: items.length,
      visible: filteredData.length,
      favorite: favoriteIds.length,
    };
  }, [items, filteredData, favoriteIds]);

  // 카테고리 목록 useMemo로 중복없이 가공
  const categories = useMemo(() => {
    const allCats = items.map((item) => item.category);
    return ['all', ...new Set(allCats)];
  }, [items]);

  return (
    <div className="container my-5" style={{ maxWidth: '960px' }}>
      <div className="card shadow-sm p-5" style={{ borderRadius: '16px', border: '1px solid #e9ecef' }}>

        <div className="text-center mb-5">
          <small className="text-primary fw-bold" style={{ fontSize: '1rem' }}>
            React Basic Review Mission 8
          </small>
          <h1 className="fw-bold m-3">React Hooks 학습 목록 관리</h1>
          <p className="text-muted">useState, useMemo, useCallback, useRef를 활용한 복습 미션입니다.</p>
        </div>

        <div className="d-flex flex-column gap-4">
          {/* 1. 검색창 영역 */}
          <div>
            <h5 className="fw-bold mb-2">검색</h5>
            <SearchForm 
              ref={searchInputRef}
              searchTerm={searchTerm} 
              setSearchTerm={setSearchTerm} 
              onFocusClick={focusSearchInput}
              onResetClick={handleReset}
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

          {/* 3. 즐겨찾기 필터 토글 버튼 */}
          <div>
            <Button variant="outline-dark" onClick={() => setFavoriteOnly((prev) => !prev)}>
              {favoriteOnly ? '전체 항목 보기' : '즐겨찾기만 보기'}
            </Button>
          </div>

          {/* 4. 학습 통계 요약 바 */}
          <StudySummary 
            summary={summary} 
            renderCount={renderCount.current} 
          />

          {/* 5. 학습 목록 영역 */}
          <div className="mt-2">
            <h5 className="fw-bold mb-3">학습 목록</h5>
            <hr className="mb-4" style={{ borderColor: '#dee2e6' }} />
            <StudyList 
              items={filteredData} 
              favoriteIds={favoriteIds} 
              toggleFavorite={toggleFavorite} 
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;