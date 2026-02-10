import Carousel from 'react-bootstrap/Carousel';

import summerSale from '../assets/clothing.png';
import electronics from '../assets/electronics.png';
import groceries from '../assets/groceries.png';

function ImagesInterval() {
  return (
    <div id="carouselImage">
      <Carousel>
        <Carousel.Item interval={1000}>
          <img className="d-block w-100" src={summerSale} alt="Clothing" />
          <Carousel.Caption className='image-container'>
            <h3>Clothing</h3>
            <p>Latest trends in fashion.</p>
          </Carousel.Caption>
        </Carousel.Item>
        <Carousel.Item interval={1000}>
          <img className="d-block w-100" src={electronics} alt="Electronics" />
          <Carousel.Caption className='image-container'>
            <h3>Electronics</h3>
            <p>Latest gadgets at unbeatable prices.</p>
          </Carousel.Caption>
        </Carousel.Item>
        <Carousel.Item interval={1000}>
          <img className="d-block w-100" src={groceries} alt="Groceries" />
          <Carousel.Caption className='image-container'>
            <h3>Groceries</h3>
            <p>Fresh products at unbeatable prices.</p>
          </Carousel.Caption>
        </Carousel.Item>
      </Carousel>
    </div>
  );
}

export default ImagesInterval;