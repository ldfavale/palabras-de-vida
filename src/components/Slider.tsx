import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

interface SliderProps {
  imageUrls: string[]; // Array of image URLs
  containerClassName?: string;
  carouselClassName?: string;
  imageClassName?: string;
  navigation?: boolean;
}

const Slider: React.FC<SliderProps> = ({
  imageUrls,
  containerClassName,
  carouselClassName,
  imageClassName,
  navigation = false,
}) => {
  if (!imageUrls || imageUrls.length === 0) {
    return (
      <div className={containerClassName}>
        <div className="flex items-center justify-center h-full bg-gray-100">
          <p className="text-xs text-gray-400">Sin imagen</p>
        </div>
      </div>
    );
  }

  return (
    <div className={containerClassName}>
      <Swiper
        spaceBetween={30}
        slidesPerView={1}
        loop={imageUrls.length > 1}
        navigation={navigation && imageUrls.length > 1}
        pagination={{ clickable: true }}
        modules={[Navigation, Pagination]}
        className={carouselClassName}
      >
        {imageUrls.map((url, index) => (
          <SwiperSlide key={index}>
            <img
              src={url}
              alt={`Slide ${index + 1}`}
              className={imageClassName}
              loading="lazy"
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Slider;
