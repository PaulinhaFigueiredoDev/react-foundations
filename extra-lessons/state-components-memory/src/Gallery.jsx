import { useState } from 'react';
import { sculptureList } from './data.js';

export default function Gallery() {
  // useState permite que o componente se lembre do índice e da visibilidade dos detalhes.
  const [index, setIndex] = useState(0);
  const [showMore, setShowMore] = useState(false);

  function handleClick() {
    setIndex(index + 1);
  }

  function handlePreviousClick() {
    setIndex(index - 1);
  }

  function handleMoreClick() {
    setShowMore(!showMore);
  }

  let sculpture = sculptureList[index];
  return (
    <>
      <button
        onClick={handlePreviousClick}
        disabled={index === 0}
      >
        Anterior
      </button>

      <button
        onClick={handleClick}
        disabled={index === sculptureList.length - 1}
      >
        Próximo
      </button>

      <h2>
        <i>{sculpture.name} </i>
        by {sculpture.artist}
      </h2>

      <h3>
        ({index + 1} of {sculptureList.length})
      </h3>

      <button onClick={handleMoreClick}>
        {showMore ? 'Hide' : 'Show'} details
      </button>
      {showMore && <p>{sculpture.description}</p>}

      <img
        key={sculpture.url}
        src={sculpture.url}
        alt={sculpture.alt}
      />
    </>
  );
}
