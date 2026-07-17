import StudyItem from './StudyItem';

export default function StudyList({ items, favoriteIds, handleToggleFavorite }) {
  if (items.length === 0) {
    return <div className="text-center text-muted py-5">조건에 맞는 학습 항목이 없습니다. 😢</div>;
  }

  return (
    <div className="d-flex flex-column gap-3">
      {items.map((item) => (
        <StudyItem
          key={item.id}
          item={item}
          isFavorite={favoriteIds.includes(item.id)}
          handleToggleFavorite={handleToggleFavorite}
        />
      ))}
    </div>
  );
}
