import React, { useMemo, useState } from "react";
import "./USlider.scss";
import Slider from "react-slick";
import Lightbox from "yet-another-react-lightbox";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import Fullscreen from "yet-another-react-lightbox/plugins/fullscreen";
import Thumbnails from "yet-another-react-lightbox/plugins/thumbnails";
import Counter from "yet-another-react-lightbox/plugins/counter";
import "yet-another-react-lightbox/styles.css";
import "yet-another-react-lightbox/plugins/thumbnails.css";
import "yet-another-react-lightbox/plugins/counter.css";

const USlider = ({ images = [], project_name = "" }) => {
    // Индекс открытой в полноэкранном просмотре картинки, -1 — просмотр закрыт.
    const [lightboxIndex, setLightboxIndex] = useState(-1);

    const slides = useMemo(
        () =>
            images.map((image, index) => ({
                src: require(`assets/projects/${image}`),
                alt: `${project_name} preview ${index + 1}`,
            })),
        [images, project_name]
    );

    const settings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
    };

    return (
        <>
            <Slider {...settings}>
                {slides.map((slide, index) => (
                    <div className="img_slider" key={index}>
                        <img
                            src={slide.src}
                            alt={slide.alt}
                            className="zoomable"
                            onClick={() => setLightboxIndex(index)}
                        />
                    </div>
                ))}
            </Slider>
            {/* Lightbox рендерится в портал, но React-события всплывают по дереву
                компонентов до Modal и закрывали бы карточку проекта — гасим их тут. */}
            <div onClick={(e) => e.stopPropagation()}>
                <Lightbox
                    open={lightboxIndex >= 0}
                    index={lightboxIndex}
                    close={() => setLightboxIndex(-1)}
                    slides={slides}
                    plugins={[Zoom, Fullscreen, Thumbnails, Counter]}
                    zoom={{ maxZoomPixelRatio: 3, scrollToZoom: true }}
                    thumbnails={{ width: 100, height: 60, border: 1, gap: 8 }}
                    controller={{ closeOnBackdropClick: true }}
                />
            </div>
        </>
    );
};

export default USlider;
