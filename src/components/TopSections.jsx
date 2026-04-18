import React from 'react';

export const Header = ({ onNavigate }) => (
    <header className="header">
        <div className="header-content">
            <button className="menu-btn"><i className="fa-solid fa-bars"></i></button>
            <div className="logo" onClick={() => onNavigate('product')} style={{cursor: 'pointer'}}><strong>worten</strong></div>
            <div className="header-actions">
                <button className="user-btn">
                    <i className="fa-regular fa-user"></i>
                    <span className="user-badge"><i className="fa-solid fa-xmark"></i></span>
                </button>
                <button className="cart-btn" onClick={() => onNavigate('cart')}><i className="fa-solid fa-cart-shopping"></i></button>
            </div>
        </div>
    </header>
);

export const ProductCore = () => {
    const [currentIndex, setCurrentIndex] = React.useState(1);
    const trackRef = React.useRef(null);

    const handleScroll = () => {
        if (trackRef.current) {
            const width = trackRef.current.clientWidth;
            const scrollLeft = trackRef.current.scrollLeft;
            const index = Math.round(scrollLeft / width) + 1;
            setCurrentIndex(index);
        }
    };

    const prevSlide = () => {
        if (trackRef.current) {
            trackRef.current.scrollBy({ left: -trackRef.current.clientWidth, behavior: 'smooth' });
        }
    };

    const nextSlide = () => {
        if (trackRef.current) {
            trackRef.current.scrollBy({ left: trackRef.current.clientWidth, behavior: 'smooth' });
        }
    };

    const images = ['/faca1.webp', '/faca2.webp'];

    return (
        <div className="content-padding bg-white">
            <div className="breadcrumb">
                Ver Loja <span>SZSMART</span>
            </div>

            <h1 className="product-title">Conjunto De Facas De Cozinha Szsmart 5cr15 Aço Martelado Profissional Cabo De Madeira (7un)</h1>

            <div className="product-gallery">
                <div className="image-wrapper">
                    <div className="carousel-track" ref={trackRef} onScroll={handleScroll}>
                        {images.map((img, i) => (
                            <div className="carousel-item" key={i}>
                                <img src={img} alt={`Faca Szsmart ${i + 1}`} />
                            </div>
                        ))}
                    </div>
                </div>
                <div className="carousel-indicator">
                    <button onClick={prevSlide} className="nav-arrow-btn">
                        <i className="fa-solid fa-angle-left"></i>
                    </button>
                    <span>{currentIndex} de {images.length}</span>
                    <button onClick={nextSlide} className="nav-arrow-btn">
                        <i className="fa-solid fa-angle-right"></i>
                    </button>
                </div>
            </div>
        </div>
    );
};

export const ExpertHighlights = () => (
    <div className="content-padding bg-white pt-0">
        <div className="expert-highlight">
            <div className="expert-badge">
                <i className="fa-regular fa-thumbs-up"></i>
                <span>worten<br/>recomenda</span>
            </div>
            <div className="expert-content">
                <h3>Os nossos especialistas destacam:</h3>
                <div className="expert-item">
                    <i className="fa-solid fa-check"></i>
                    <span>Conjunto Profissional de 7 Peças</span>
                </div>
                <div className="expert-item">
                    <i className="fa-solid fa-check"></i>
                    <span>Lâminas em Aço Martelado 5cr15</span>
                </div>
                <div className="expert-item">
                    <i className="fa-solid fa-check"></i>
                    <span>Cabos de Madeira Ergonómicos</span>
                </div>
            </div>
        </div>
    </div>
);
