import React, { useState, useEffect } from 'react';
import { Search, Plus, Trash2, ShoppingCart, CheckCircle2, ChevronRight, ChevronLeft, Download, Monitor, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const STEPS = [
  { id: 'cpu', label: 'Processador', category: 'Processador' },
  { id: 'mb', label: 'Placa Mãe', category: 'Placa Mãe' },
  { id: 'ram', label: 'Memória RAM', category: 'Memória RAM' },
  { id: 'gpu', label: 'Placa de Vídeo', category: 'Placa de Vídeo' },
  { id: 'ssd', label: 'Armazenamento', category: 'Armazenamento' },
  { id: 'psu', label: 'Fonte', category: 'Fonte' },
  { id: 'case', label: 'Gabinete', category: 'Gabinete' },
];

const MOCK_HARDWARE = [
  // CPUs
  { id: 1, name: 'Processador AMD Ryzen 7 5700X', price: 1299.90, store: 'Kabum', category: 'Processador', image: 'https://images.kabum.com.br/produtos/fotos/335300/processador-amd-ryzen-7-5700x-3-4ghz-4-6ghz-max-turbo-cache-36mb-am4-sem-video-100-100000926wof_1649339242_m.jpg' },
  { id: 8, name: 'Processador Intel Core i5-13600K', price: 1989.00, store: 'Terabyte', category: 'Processador', image: 'https://www.terabyteshop.com.br/img/produtos/g/processador-intel-core-i5-13600k-35ghz-51ghz-turbo-13-geracao-lga-1700-bx8071513600k_151249.jpg' },
  // Motherboards
  { id: 5, name: 'Placa Mãe Gigabyte B550M Aorus Elite', price: 799.90, store: 'Terabyte', category: 'Placa Mãe', image: 'https://www.terabyteshop.com.br/img/produtos/g/placa-mae-gigabyte-b550m-aorus-elite-chipset-b550-amd-am4-matx-ddr4_116743.jpg' },
  { id: 9, name: 'Placa Mãe ASUS TUF Gaming B660M-Plus', price: 989.00, store: 'Kabum', category: 'Placa Mãe', image: 'https://images.kabum.com.br/produtos/fotos/293262/placa-mae-asus-tuf-gaming-b660m-plus-d4-intel-lga1700-matx-ddr4-tuf-gaming-b660m-plus-d4_1641381395_m.jpg' },
  // RAM
  { id: 3, name: 'Memória RAM Corsair Vengeance 16GB (2x8)', price: 349.90, store: 'Pichau', category: 'Memória RAM', image: 'https://media.pichau.com.br/media/catalog/product/cache/2f958555330323e505eba76930bdf27a/c/m/cmw16gx4m2c3200c16-1.jpg' },
  { id: 10, name: 'Memória RAM Kingston Fury Renegade 32GB', price: 729.00, store: 'Kabum', category: 'Memória RAM', image: 'https://images.kabum.com.br/produtos/fotos/192233/memoria-kingston-fury-renegade-rgb-16gb-3200mhz-ddr4-cl16-preto-kf432c16rb1a-16_1627932646_m.jpg' },
  // GPU
  { id: 2, name: 'Placa de Vídeo RTX 4060 Ti MSI', price: 2499.00, store: 'Terabyte', category: 'Placa de Vídeo', image: 'https://www.terabyteshop.com.br/img/produtos/g/placa-de-video-msi-nvidia-geforce-rtx-4060-ti-ventus-2x-black-8g-oc-8gb-gddr6-dlss-ray-tracing_162386.jpg' },
  { id: 11, name: 'Placa de Vídeo RTX 3060 Gigabyte', price: 1799.00, store: 'Pichau', category: 'Placa de Vídeo', image: 'https://media.pichau.com.br/media/catalog/product/cache/2f958555330323e505eba76930bdf27a/g/v/gv-n3060eagle-oc-12gd-rev2-0_1.jpg' },
  // Storage
  { id: 4, name: 'SSD Kingston NV2 1TB NVMe', price: 389.00, store: 'Kabum', category: 'Armazenamento', image: 'https://images.kabum.com.br/produtos/fotos/380544/ssd-2tb-kingston-nv2-m-2-2280-pcie-nvme-leitura-3500mb-s-e-gravacao-2800mb-s-snv2s-2000g_1664205568_m.jpg' },
  // PSU
  { id: 6, name: 'Fonte Corsair RM750e 750W 80 Plus Gold', price: 649.00, store: 'Pichau', category: 'Fonte', image: 'https://media.pichau.com.br/media/catalog/product/cache/2f958555330323e505eba76930bdf27a/c/p/cp-9020262-na-1.jpg' },
  // Case
  { id: 7, name: 'Gabinete NZXT H5 Flow', price: 599.00, store: 'Kabum', category: 'Gabinete', image: 'https://images.kabum.com.br/produtos/fotos/395640/gabinete-gamer-nzxt-h5-flow-mid-tower-lateral-em-vidro-temperado-frente-em-mesh-2x-fans-atx-preto-cc-h51fb-01_1667502390_m.jpg' },
];

function App() {
  const [currentStepIdx, setCurrentStepIdx] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const [budget, setBudget] = useState({}); // { cpu: product, mb: product, ... }
  
  const currentStep = STEPS[currentStepIdx];
  
  const filteredProducts = MOCK_HARDWARE.filter(p => 
    p.category === currentStep.category &&
    (searchTerm === '' || p.name.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const selectProduct = (product) => {
    setBudget(prev => ({ ...prev, [currentStep.id]: product }));
    if (currentStepIdx < STEPS.length - 1) {
      setCurrentStepIdx(currentStepIdx + 1);
      setSearchTerm('');
    }
  };

  const removeFromBudget = (stepId) => {
    const newBudget = { ...budget };
    delete newBudget[stepId];
    setBudget(newBudget);
  };

  const total = Object.values(budget).reduce((acc, item) => acc + item.price, 0);

  const formatCurrency = (val) => {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(val);
  };

  const isCompleted = Object.keys(budget).length === STEPS.length;

  return (
    <div className="container">
      <header>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.5rem' }}>
          <Monitor size={32} color="#3b82f6" />
          <h1>PC Master Configurator</h1>
        </div>
        <p className="subtitle">Monte seu PC passo a passo com peças de confiança.</p>
      </header>

      {/* Stepper Progress */}
      <div className="glass-morphism" style={{ padding: '1.5rem', marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', overflowX: 'auto' }}>
        {STEPS.map((step, idx) => (
          <div 
            key={step.id} 
            onClick={() => setCurrentStepIdx(idx)}
            style={{ 
              display: 'flex', 
              flexDirection: 'column', 
              alignItems: 'center', 
              gap: '0.5rem', 
              cursor: 'pointer',
              opacity: currentStepIdx === idx ? 1 : budget[step.id] ? 0.8 : 0.4,
              minWidth: '100px'
            }}
          >
            <div style={{ 
              width: '32px', 
              height: '32px', 
              borderRadius: '50%', 
              background: budget[step.id] ? '#10b981' : currentStepIdx === idx ? '#3b82f6' : 'rgba(255,255,255,0.1)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontWeight: 'bold',
              border: currentStepIdx === idx ? '2px solid white' : 'none'
            }}>
              {budget[step.id] ? <Check size={18} /> : idx + 1}
            </div>
            <span style={{ fontSize: '0.75rem', fontWeight: 600, color: currentStepIdx === idx ? '#3b82f6' : 'var(--text-dim)' }}>
              {step.label}
            </span>
          </div>
        ))}
      </div>

      <div className="app-grid">
        <main>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <h2 style={{ fontSize: '1.5rem' }}>Etapa {currentStepIdx + 1}: {currentStep.label}</h2>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button 
                className="btn btn-secondary" 
                disabled={currentStepIdx === 0}
                onClick={() => setCurrentStepIdx(currentStepIdx - 1)}
              >
                <ChevronLeft size={18} /> Anterior
              </button>
              <button 
                className="btn btn-secondary" 
                disabled={currentStepIdx === STEPS.length - 1}
                onClick={() => setCurrentStepIdx(currentStepIdx + 1)}
              >
                Próximo <ChevronRight size={18} />
              </button>
            </div>
          </div>

          <div className="search-container">
            <Search className="search-icon" size={20} />
            <input 
              type="text" 
              className="search-input" 
              placeholder={`Pesquisar ${currentStep.label}...`}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="products-list">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
              >
                {filteredProducts.map((product) => (
                  <div key={product.id} className="product-card glass-morphism" style={{ marginBottom: '1rem' }}>
                    <div className="product-img-wrapper" style={{ background: 'white', borderRadius: '12px', overflow: 'hidden' }}>
                      <img 
                        src={product.image} 
                        alt={product.name} 
                        className="product-img" 
                        onError={(e) => {
                          e.target.onerror = null; 
                          e.target.src = 'https://placehold.co/140x140?text=Hardware';
                        }}
                      />
                    </div>
                    <div className="product-info">
                      <span className="product-store">{product.store}</span>
                      <h3 className="product-title">{product.name}</h3>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginTop: '0.5rem' }}>
                        <span className="product-price">{formatCurrency(product.price)}</span>
                        <span style={{ color: '#94a3b8', fontSize: '0.8rem' }}>à vista no PIX</span>
                      </div>
                    </div>
                    <button 
                      className={`btn ${budget[currentStep.id]?.id === product.id ? 'btn-secondary' : 'btn-primary'}`}
                      onClick={() => selectProduct(product)}
                      style={{ background: budget[currentStep.id]?.id === product.id ? '#10b981' : undefined }}
                    >
                      {budget[currentStep.id]?.id === product.id ? <><Check size={18} /> Selecionado</> : 'Selecionar'}
                    </button>
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
            
            {filteredProducts.length === 0 && (
              <div style={{ textAlign: 'center', padding: '3rem', color: '#94a3b8' }}>
                Nenhum(a) {currentStep.label} encontrado para "{searchTerm}"
              </div>
            )}
          </div>
        </main>

        <aside>
          <div className="budget-sidebar glass-morphism">
            <div className="budget-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <ShoppingCart size={20} color="#8b5cf6" />
                <h2 style={{ fontSize: '1.2rem' }}>Resumo da Montagem</h2>
              </div>
              <span style={{ background: 'rgba(59, 130, 246, 0.2)', padding: '2px 8px', borderRadius: '4px', fontSize: '0.8rem' }}>
                {Object.keys(budget).length}/{STEPS.length}
              </span>
            </div>

            <div className="budget-items">
              {STEPS.map((step) => (
                <div key={step.id} style={{ marginBottom: '1rem', borderBottom: '1px solid var(--glass-border)', paddingBottom: '0.5rem' }}>
                  <div style={{ fontSize: '0.7rem', color: 'var(--accent-primary)', fontWeight: 'bold', textTransform: 'uppercase' }}>
                    {step.label}
                  </div>
                  {budget[step.id] ? (
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '4px' }}>
                      <div style={{ fontSize: '0.85rem', fontWeight: 600, maxWidth: '180px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {budget[step.id].name}
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <span style={{ fontSize: '0.85rem' }}>{formatCurrency(budget[step.id].price)}</span>
                        <button className="remove-btn" onClick={() => removeFromBudget(step.id)}><Trash2 size={14} /></button>
                      </div>
                    </div>
                  ) : (
                    <div style={{ fontSize: '0.85rem', color: '#475569', fontStyle: 'italic', marginTop: '4px' }}>
                      Não selecionado
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="budget-footer">
              <div className="total-row">
                <span style={{ fontSize: '1rem', color: '#94a3b8' }}>Total</span>
                <span>{formatCurrency(total)}</span>
              </div>
              <button 
                className="btn btn-primary" 
                style={{ width: '100%', justifyContent: 'center', marginBottom: '0.75rem', background: isCompleted ? '#10b981' : undefined }}
                disabled={!isCompleted}
              >
                {isCompleted ? <><Download size={18} /> Finalizar Orçamento</> : 'Selecione todas as peças'}
              </button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

export default App;
