import PhotoSwipeLightbox from 'photoswipe/lightbox';
import 'photoswipe/style.css';

export default () => ({
    init() {
        const lightbox = new PhotoSwipeLightbox({
            gallery: this.$refs.gallery,
            children: 'a',
            bgOpacity: 0.8,
            pswpModule: () => import('photoswipe')
        })

        lightbox.init()
    }
})

