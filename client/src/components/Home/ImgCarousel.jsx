import React from 'react';
import Carousel from 'react-bootstrap/Carousel';

const slides = [
  'Union Air Jordan 1',
  'Travis Scott Jordan 1 Retro',
  'Air Jordan 3 Black Cement',
  'Nike Sacai LDWaffle',
  'Yeezy Boost 350 V2',
];

export default function ImgCarousel() {
  return (
    <Carousel>
      {slides.map((name, i) => (
        <Carousel.Item key={name}>
          <img
            className='d-block w-100'
            src={`/assets/images/slide_${i + 1}.jpg`}
            alt={name}
          />
        </Carousel.Item>
      ))}
    </Carousel>
  );
}
