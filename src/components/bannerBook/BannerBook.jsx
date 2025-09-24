import './BannerBook.css'
import AOS from 'aos';
import 'aos/dist/aos.css';
import { useEffect } from 'react';

const BannerBook = () => {

  useEffect(() => {
    AOS.init();
  }, []);

  return (
    <div className='banbook'>
      <div data-aos="fade-right" data-aos-duration="1000">
        <img src="./book.png" alt="" />
      </div>
      <div  data-aos="fade-left" data-aos-duration="1000" className='banbook_text'>
        <h2>¡COMPRA LOS LIBROS!</h2>
        <p>Compra los ebooks de INGLÉS EUREKA <br /> ¡Sólo presiona el botón!</p>
        <button className='btn btn-secondary btn-longest'>COMPRAR</button>
      </div>
    </div>
  )
}

export default BannerBook
