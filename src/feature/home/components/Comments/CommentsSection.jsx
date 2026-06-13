import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';

const StarIcon = ({ filled, half }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill={half ? "url(#grad1)" : (filled ? "currentColor" : "none")} viewBox="0 0 24 24" stroke="currentColor" className="w-5 h-5 text-yellow-400">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
  </svg>
);

const VerifiedIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" className="w-5 h-5 text-green-600 ml-1"><path fillRule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12Zm13.36-1.814a.75.75 0 1 0-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 0 0-1.06 1.06l2.5 2.5a.75.75 0 0 0 1.14-.094l3.74-5.24Z" clipRule="evenodd" /></svg>
);

const CommentsSection = () => {
  const reviews = [
    { id: 1, name: "Samantha D.", stars: 5, comment: "I absolutely love this t-shirt! The design is unique and the fabric feels so comfortable." },
    { id: 2, name: "Alex M.", stars: 4, comment: "The t-shirt exceeded my expectations! The colors are vibrant and the print quality is top-notch." },
    { id: 3, name: "Ethan R.", stars: 5, comment: "This t-shirt is a must-have for anyone who appreciates good design. The fit is perfect." },
    { id: 4, name: "Olivia P.", stars: 4, comment: "As a UI/UX enthusiast, I value simplicity and functionality. This t-shirt represents those principles." }
  ];

  const renderStars = (rating) => [...Array(5)].map((_, i) => <StarIcon key={i} filled={i < rating} />);

  return (
    <section className="max-w-7xl mx-auto py-16 px-6">
      <div className="flex justify-between items-center mb-10">
        <h2 className="text-3xl md:text-5xl font-extrabold uppercase">OUR HAPPY CUSTOMERS</h2>
        <div className="flex gap-4">
          <button className="swiper-prev p-3 rounded-full bg-gray-100 hover:bg-gray-200 transition">←</button>
          <button className="swiper-next p-3 rounded-full bg-gray-100 hover:bg-gray-200 transition">→</button>
        </div>
      </div>

      <Swiper
        modules={[Navigation]}
        navigation={{ prevEl: '.swiper-prev', nextEl: '.swiper-next' }}
        spaceBetween={20}
        slidesPerView={1}
        breakpoints={{ 768: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }}
        loop={true}
        className="w-full"
      >
        {reviews.map((review) => (
          <SwiperSlide key={review.id} className="h-auto">
            <div className="border border-gray-200 rounded-2xl p-6 h-full flex flex-col gap-3">
              <div className="flex">{renderStars(review.stars)}</div>
              <div className="flex items-center font-bold text-lg">
                {review.name} <VerifiedIcon />
              </div>
              <p className="text-gray-500 text-sm leading-relaxed italic">"{review.comment}"</p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};
export default CommentsSection;