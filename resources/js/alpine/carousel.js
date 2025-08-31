import Swiper from 'swiper';
import { Autoplay,Pagination } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/pagination';

export default (autoPlay = false) => ({
    init() {
        const options = {
            modules: [Autoplay, Pagination],
            loop: true,
            pagination: {
                el: ".swiper-pagination",
                clickable: true
            },
            fadeEffect: {
                crossFade: true
            },
        }

        if (autoPlay) {
            // options.autoplay = {
            //     delay: 5000,
            //     disableOnInteraction: false
            // }
        }

        new Swiper(this.$refs.swiper, options)
    }
});
