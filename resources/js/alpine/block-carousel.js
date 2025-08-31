import Swiper from 'swiper';
import {Autoplay, Navigation, Pagination} from 'swiper/modules';

import 'swiper/css';
// import 'swiper/css/navigation';

export default () => ({
    init() {
        console.log('Media carousel')
        const options = {
            modules: [Autoplay, Pagination, Navigation],
            fadeEffect: {
                crossFade: true
            },
            slidesPerView: 1,
            spaceBetween: 32,
            breakpoints: {
                640: {
                    slidesPerView: 2,
                },
                1024: {
                    slidesPerView: 4,
                }
            },
            navigation: {
                nextEl: ".swiper-button-next",
                prevEl: ".swiper-button-prev",
            }
        }

        new Swiper(this.$refs.block_swiper, options)
    }
});
