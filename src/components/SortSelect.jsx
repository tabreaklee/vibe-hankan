import { sortOptions } from '../data/productSort.js'
import '../styles/SortSelect.css'

// 상품 목록 화면의 정렬 선택 상자
function SortSelect({ value, onChange }) {
  return (
    <select
      className="sort-select"
      aria-label="상품 정렬"
      value={value}
      onChange={(event) => onChange(event.target.value)}
    >
      {sortOptions.map((option) => (
        <option key={option.id} value={option.id}>
          {option.name}
        </option>
      ))}
    </select>
  )
}

export default SortSelect
