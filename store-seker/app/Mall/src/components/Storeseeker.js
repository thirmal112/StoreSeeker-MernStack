import React, { useState } from 'react';

const Storeseeker = ({ mall }) => {
  const [selectedStall, setSelectedStall] = useState(null);

  return (
    <div>
      <h1>{mall.name}</h1>
      {selectedStall ? (
        <div>
          <h2>{selectedStall.name}</h2>
          <p>Directions: <span style={{ color: 'blue' }}>{selectedStall.directions}</span></p>
          <ul>
            {selectedStall.items.map((item, index) => (
              <li key={index}>
                {item.name}: {item.cost}
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <ul>
          {mall.stalls.map((stall, index) => (
            <li key={index}>
              <button onClick={() => setSelectedStall(stall)}>
                Discover {stall.name}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Storeseeker;
