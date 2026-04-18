import React from 'react';

export const TechModal = ({ isOpen, onClose }) => {
    if (!isOpen) return null;

    const sections = [
        {
            title: 'Referências',
            items: [
                { label: 'Referência', value: 'MRKEAN-6930751432079', info: true },
                { label: 'EAN', value: '6930751432079', info: true },
                { label: 'Marca', value: 'SZSMART', info: true }
            ]
        },
        {
            title: 'Características Específicas',
            items: [
                { label: 'Tipologia', value: 'Facas De Cozinha', info: true }
            ]
        },
        {
            title: 'Características Físicas',
            items: [
                { label: 'Cor', value: 'Castanho', info: true },
                { label: 'Dimensões', value: '1x1x1cm', info: true },
                { label: 'Material', value: '5cr15 Aço Martelado', info: true },
                { label: 'Quantidades', value: '7', info: true }
            ]
        }
    ];

    return (
        <div className={`modal-overlay ${isOpen ? 'open' : ''}`}>
            <div className="modal-content">
                <header className="modal-header">
                    <div style={{flex: 1}}></div>
                    <button className="close-btn" onClick={onClose}>
                        FECHAR <i className="fa-solid fa-xmark"></i>
                    </button>
                </header>

                <div className="modal-body tech-scroll">
                    <h2 className="modal-title" style={{fontSize: '1.2rem', marginBottom: '32px'}}>Características técnicas</h2>

                    {sections.map((section, sIndex) => (
                        <div key={sIndex} className="tech-section">
                            <h3 className="section-title">{section.title}</h3>
                            <div className="specs-table">
                                {section.items.map((item, iIndex) => (
                                    <div key={iIndex} className="spec-row">
                                        <div className="spec-label">
                                            {item.label} 
                                            {item.info && <i className="fa-solid fa-circle-info info-icon"></i>}
                                        </div>
                                        <div className="spec-value">{item.value}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};
