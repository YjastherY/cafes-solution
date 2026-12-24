import { useEffect, useState } from 'react';
import FilterCafes from './FilterCafes.jsx';
import stations from './stations.js';

export default function CafesTable() {
  const [cafes, setCafes] = useState([]);
  const [station, setStation] = useState('All');

  useEffect(() => {
    fetch('/cafes')
      .then((response) => response.json())
      .then((data) => setCafes(data.cafes));
  }, []);

  const filtered = station === 'All'
    ? cafes
    : cafes.filter((cafe) => cafe.subwayCode === station);

  return (
    <div className="cafesTable">
      <FilterCafes value={station} onChange={(event) => setStation(event.target.value)} />
      <ul className="cardsList">
        {filtered.map((cafe) => (
          <li className="card" key={cafe.id}>
            <img src={cafe.img || '/placeholder.svg'} alt="" />
            <h2>{cafe.name}</h2>
            <p>{cafe.desc}</p>
            <p>{cafe.address}</p>
            <p>{`Метро: ${stations[cafe.subwayCode]}`}</p>
            <p>{cafe.workTime}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
