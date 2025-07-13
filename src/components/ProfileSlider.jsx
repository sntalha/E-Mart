import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/scss';
import 'swiper/scss/pagination';
import 'swiper/scss/navigation';
import ProfileCard from './ProfileCard';
import person1 from '../assets/images/person1.png';
import person2 from '../assets/images/person2.png';
import person3 from '../assets/images/person3.png';
import { Navigation, Pagination } from 'swiper/modules';

export const ProfileSlider = () => {
    const team = [
        { image: person1, name: "Tom Cruise", role: "Founder & Chairman" },
        { image: person2, name: "Emma Watson", role: "Managing Director" },
        { image: person3, name: "Will Smith", role: "Product Designer" },
        { image: person1, name: "Tom Cruise", role: "Founder & Chairman" },
        { image: person2, name: "Emma Watson", role: "Managing Director" },
        { image: person3, name: "Will Smith", role: "Product Designer" },
        { image: person1, name: "Tom Cruise", role: "Founder & Chairman" },
        { image: person2, name: "Emma Watson", role: "Managing Director" },
        { image: person3, name: "Will Smith", role: "Product Designer" }
    ]
    return (
        <>
            <Swiper
                slidesPerView={4}
                spaceBetween={150}
                breakpoints={{
                    0: { slidesPerView: 1, spaceBetween: 20 },
                    768: { slidesPerView: 2, spaceBetween: 20 },
                    992: { slidesPerView: 3, spaceBetween: 30 },
                    1200: { slidesPerView: 3, spaceBetween: 30 },
                }}
                pagination={{
                    clickable: true,
                }}
                modules={[ Pagination, Navigation]}
                className="mySwiper banner-slider"
            >
                {team.map((member, key) => (
                    <SwiperSlide key={key} className='d-flex justify-content-center'>
                        {console.log(member)}
                        <ProfileCard props={{ image: member.image, name: member.name, role: member.role }} />
                    </SwiperSlide>
                ))}
            </Swiper>
        </>
    );
}