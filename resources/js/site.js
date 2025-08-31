// This is all you.
import { Livewire, Alpine } from '../../vendor/livewire/livewire/dist/livewire.esm';
import Clipboard from '@ryangjchandler/alpine-clipboard'

window.Alpine = Alpine

// Plugins
Alpine.plugin(Clipboard)

// Data
import Lightbox from "./alpine/lightbox.js";
import Copy from "./alpine/copy-to-clipboard.js";
import Carousel from "./alpine/carousel.js";
import BlockCarousel from "./alpine/block-carousel.js";
import ContactForm from "./alpine/contact-form.js";

Alpine.data('lightbox', Lightbox)
Alpine.data('copyText', Copy)
Alpine.data('carousel', Carousel)
Alpine.data('blockCarousel', BlockCarousel)
Alpine.data('contactForm', ContactForm)
// Alpine.start()

Livewire.start()

