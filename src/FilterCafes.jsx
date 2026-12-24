import stations from './stations.js';

export default function FilterCafes({ value = 'All', onChange } = {}) {
  return (
    <div className="controls">
      <select name="subway" id="subway" value={value} onChange={onChange}>
        <option value="All">Все</option>
        {Object.entries(stations).map(([code, name]) => (
          <option key={code} value={code}>{name}</option>
        ))}
      </select>
    </div>
  );
}
