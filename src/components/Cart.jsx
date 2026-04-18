import React, { useState } from 'react';

export const Cart = ({ navigate }) => {
    const [quantity, setQuantity] = useState(1);
    const productPrice = 47.90;
    const insurancePrice = 0.00;

    const subtotal = (productPrice * quantity) + insurancePrice;

    const handleIncrease = () => setQuantity(q => q + 1);
    const handleDecrease = () => setQuantity(q => Math.max(1, q - 1));

    return (
        <div className="cart-page">
            <header className="cart-header">
                <h1>O meu carrinho <span>({quantity + 1} artigos)</span></h1>
            </header>

            <section className="cart-items-list">
                {/* Product Item */}
                <div className="cart-item">
                    <div className="cart-img-box">
                        <img src="/faca1.webp" alt="Conjunto de Facas" />
                    </div>
                    <div className="cart-item-info">
                        <h2 className="cart-item-title">
                            Conjunto De Facas De Cozinha Szsmart 5cr15 Aço Martelado Profissional Cabo De Madeira (7un)
                        </h2>
                        <div className="cart-item-price">
                            <span className="currency">€</span>47,<span className="cents">90</span>
                        </div>
                        <div className="cart-item-vendor">
                            Vendido por: <strong>OÛ LOSHKAAEW</strong>
                        </div>
                        
                        <div className="cart-delivery-info">
                            <div className="cart-delivery-row">
                                <i className="fa-solid fa-truck"></i>
                                <span>Entrega em 10 a 21 dias úteis <strong className="green-text">Grátis</strong></span>
                            </div>
                        </div>

                        <div className="cart-item-actions">
                            <div className="qty-selector">
                                <button className="qty-btn" onClick={handleDecrease}>-</button>
                                <span>{quantity}</span>
                                <button className="qty-btn" onClick={handleIncrease}>+</button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Service Item (Worten Resolve) */}
                <div className="worten-resolve-section">
                    <div className="resolve-logo">
                        <strong style={{color: '#2856e1', fontSize: '1.2rem'}}>worten</strong>
                        <span style={{color: '#2856e1', fontSize: '1.2rem'}}>resolve</span>
                    </div>
                    <div className="resolve-row">
                        <div className="resolve-info">
                            Seguro Garantia: +3 anos de proteção contra avarias após a garantia de fabricante
                            <div className="resolve-price">€32,99</div>
                        </div>
                        <a href="#" className="alter-link">Alterar</a>
                    </div>
                </div>
            </section>

            <section className="order-summary">
                <div className="summary-row">
                    <span>Subtotal</span>
                    <span>€{subtotal.toFixed(2).replace('.', ',')}</span>
                </div>
                <div className="summary-row">
                    <span>Custos de envio estimados</span>
                    <span className="green-text">€0,00</span>
                </div>
                
                <div className="summary-total">
                    <span className="total-label">Total</span>
                    <div className="total-price">
                        {/* Split the total into main part and cents */}
                        <span className="main-price">€{Math.floor(subtotal)},<span className="cents">{(subtotal % 1).toFixed(2).split('.')[1]}</span></span>
                    </div>
                </div>

                <div className="payment-badges-grid">
                    <img src="/mbway.svg" alt="MBway" className="payment-badge" style={{height: '40px'}} />
                    <img src="/multibanoc.svg" alt="Multibanco" className="payment-badge" style={{height: '55px'}} />
                </div>

                <div style={{marginTop: '30px'}}>
                    <button className="add-to-cart-btn" style={{width: '100%', justifyContent: 'center', padding: '16px'}} onClick={() => navigate('checkout')}>
                        Finalizar Compra
                    </button>
                </div>
            </section>
        </div>
    );
};
