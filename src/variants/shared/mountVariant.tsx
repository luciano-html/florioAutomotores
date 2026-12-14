import React from 'react';
import ReactDOM from 'react-dom/client';
import '../../styles/global.css';
import './vx-base.css';
import './vx-modal.css';
import { VariantApp } from './VariantApp';
import { VariantId } from './variantsMeta';

export function mountVariant(variant: VariantId) {
  document.documentElement.dataset.variant = variant;
  ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
      <VariantApp variant={variant} />
    </React.StrictMode>
  );
}
