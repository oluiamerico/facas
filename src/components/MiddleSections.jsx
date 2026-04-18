import React from 'react';

export const PricingActions = () => (
    <div className="content-padding">
        <div className="price-section">
            <div className="top-price-info">
                <span className="old-price">€126,00</span>
                <span className="discount-badge">-62%</span>
            </div>
            <div className="price">
                <span className="currency">€</span>47,<span className="cents">90</span>
            </div>
        </div>
    </div>
);

export const PurchasingOptions = ({ onOpenModal, onOpenReturnModal, onOpenTechModal, selectedWarranty, onRemoveWarranty }) => (
    <div className="content-padding pt-0">
        <div className="delivery-options card">
            <div className="option-header">
                <i className="fa-solid fa-store"></i>
                <h3>Levanta na loja</h3>
            </div>
            <div className="option-item">
                <div className="item-details">
                    <span className="time">Indisponível para este artigo</span>
                </div>
            </div>

            <div className="option-header mt-4">
                <i className="fa-solid fa-truck"></i>
                <h3>Recebe em casa</h3>
            </div>
            <div className="option-item">
                <div className="item-details">
                    <span className="time">Em <strong>10 a 21 dias úteis</strong></span>
                </div>
                <span className="tag-green">Grátis</span>
            </div>
        </div>

        <div className="warranty-card card blue-tint">
            {selectedWarranty ? (
                <div className="selected-warranty-view">
                    <div className="selected-black-box">
                        <i className="fa-solid fa-check"></i>
                    </div>
                    <div className="selected-info">
                        <span className="label">Selecionado <strong>Seguro Garantia: {selectedWarranty.title.replace('+ ', '')}</strong></span>
                        <span className="price"><strong>€{selectedWarranty.price},{selectedWarranty.cents}</strong></span>
                    </div>
                    <i className="fa-solid fa-chevron-right ml-auto" onClick={onOpenModal} style={{cursor: 'pointer'}}></i>
                </div>
            ) : (
                <label className="warranty-checkbox">
                    <input type="checkbox" onChange={onOpenModal} checked={false} />
                    <span className="checkmark"></span>
                    <div className="warranty-text">
                        <span className="add-text">Adicionar <strong>Garantia Extra</strong></span>
                        <span className="price-text">Desde <strong>€15,99</strong></span>
                    </div>
                    <i className="fa-solid fa-chevron-right ml-auto" onClick={onOpenModal} style={{cursor: 'pointer'}}></i>
                </label>
            )}
            <button className="link mt-3 block bg-transparent border-none p-0 text-left cursor-pointer" onClick={onOpenModal}>
                Ver todas as opções
            </button>
        </div>

        <div className="seller-card">

            <div className="seller-info">
                Vendido por <strong className="worten-red-text">OÛ LOSHKAAEW</strong>
            </div>
            <div className="return-policy">
                <div className="policy-text">
                    <h4>Devolução grátis em 14 dias numa loja Worten</h4>
                    <button className="link bg-transparent border-none p-0 cursor-pointer" onClick={onOpenReturnModal}>Saber mais</button>
                </div>
            </div>
            <div className="other-offers pt-0">

                <h3>Ver outras ofertas</h3>
                <p>Vendido por <a href="#" className="link-dark underline">+38 vendedores</a> desde <strong>€153,73</strong></p>
            </div>
        </div>

        <div className="payment-card border-tb">
            <div className="universo-logo">
                <strong><span style={{color:'#1e3a8a'}}>u</span>niverso.</strong>
            </div>
            <div className="payment-flex">
                <div className="payment-info">
                    <h4>Paga em prestações desde</h4>
                    <p><span className="red-text">€50,00/mês</span> em 4 meses sem juros</p>
                </div>
                <button className="btn-outline-red">SABE MAIS</button>
            </div>
        </div>

        <div className="accordion-section border-tb mt-0" style={{marginTop: "16px"}}>
            <div className="accordion-header cursor-pointer" onClick={onOpenTechModal}>
                <i className="fa-solid fa-braille"></i>
                <h3>Características técnicas</h3>
                <i className="fa-solid fa-chevron-right ml-auto"></i>
            </div>
        </div>
    </div>
);

const reviewsData = [
    { id: 1, name: "Anónimo", stars: 5, date: "há 7 dias", text: "Estou satisfeita com o produto", verified: true },
    { id: 2, name: "Ermelinda", stars: 5, date: "há 18 dias", title: "2 gavetas e multifunções.", text: "Comprei este produto há umas semanas já usei algumas vezes e estou muito satisfeito.", verified: true, recommend: true },
    { id: 3, name: "João Silva", stars: 5, date: "há 1 mês", text: "Excelente fritadeira! O cesto duplo é uma maravilha para fazer frango e batatas ao mesmo tempo.", verified: true, recommend: true },
    { id: 4, name: "Maria Santos", stars: 5, date: "há 1 mês", text: "Muito prática e fácil de limpar. Recomendo vivamente.", verified: true, recommend: true },
    { id: 5, name: "Hélder P.", stars: 4, date: "há 2 meses", text: "Design moderno e funcional. A comida fica estaladiça sem o óleo.", verified: true },
    { id: 6, name: "Ana Costa", stars: 4, date: "há 2 meses", text: "Um pouco grande para a minha bancada, mas compensa imenso no dia a dia.", verified: true },
    { id: 7, name: "Carlos R.", stars: 5, date: "há 3 meses", text: "A melhor compra que fiz este ano. Poupa imenso tempo nas refeições.", verified: true, recommend: true },
    { id: 8, name: "Sofia L.", stars: 5, date: "há 3 meses", text: "Silenciosa e eficiente. As funcionalidades digitais são muito intuitivas.", verified: true, recommend: true },
    { id: 9, name: "Paulo Ferreira", stars: 5, date: "há 4 meses", text: "A capacidade de 9L é perfeita para famílias grandes.", verified: true, recommend: true },
    { id: 10, name: "Marta B.", stars: 4, date: "há 4 meses", text: "Cumpre o que promete. As batatas fritas ficam ótimas.", verified: true },
    { id: 11, name: "Ricardo G.", stars: 5, date: "há 5 meses", text: "Qualidade de construção impecável. Philips é sempre uma garantia.", verified: true, recommend: true },
    { id: 12, name: "Luísa F.", stars: 5, date: "há 5 meses", text: "Adoro a cor cobre, fica lindíssima na cozinha.", verified: true, recommend: true },
    { id: 13, name: "Tiago M.", stars: 3, date: "há 6 meses", text: "Funciona bem, mas achei o manual de instruções um pouco confuso.", verified: true },
    { id: 14, name: "Beatriz S.", stars: 5, date: "há 6 meses", text: "Perfeita! Faço tudo nela, desde bolos a assados.", verified: true, recommend: true },
    { id: 15, name: "Jorge N.", stars: 4, date: "há 7 meses", text: "Muito boa, mas consome um pouco mais de energia do que esperava.", verified: true }
];

export const ReviewsSection = () => null;
