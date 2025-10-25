import React, { useState, useEffect } from 'react';

function WindowSize() {
  const [width, setWidth] = useState(window.innerWidth);
  const [height, setHeight] = useState(window.innerHeight);

  useEffect(() => {
    function handleResize() {
      setWidth(window.innerWidth);
      setHeight(window.innerHeight);
    }

    window.addEventListener('resize', handleResize);
    console.log('event listener added');

    return () => {
      window.removeEventListener('resize', handleResize);
      console.log('event listener removed');
    };
  }, []);   //  else it keeps on printing because event lisner keeps on going

  useEffect(() => {
    document.title = `size ${width} ${height}`;
  }, [width, height]);

  return (
    <>
      <p>window width: {width}</p>
      <p>window height: {height}</p>
    </>
  );
}

export default WindowSize;
