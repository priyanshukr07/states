import React from 'react';
import One8Carousel from './One8Carousel';

const slides = [
  {
    image: 'https://picsum.photos/id/1018/800/450',
    title: 'Mountain Peaks',
    description: 'Explore scenic views across the highlands.',
  },
  {
    image: 'https://picsum.photos/id/1015/800/450',
    title: 'River Valley',
    description: 'Calm waters winding through the canyon.',
  },
  {
    image: 'https://picsum.photos/id/1019/800/450',
    title: 'Coastal Horizon',
    description: 'Sunset over the open ocean.',
  },
];

function App() {
  return (
    <div style={{ padding: '40px' }}>
      <Carousel/>
    </div>
  );
}

export default App;