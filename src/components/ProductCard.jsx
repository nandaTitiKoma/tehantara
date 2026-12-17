import React from 'react';
import { urlFor } from '../lib/sanity';

export const ProductCard = ({ product, onSelect }) => {
  const thumbSource = product?.panelImage || product?.gallery?.[0];
  const thumbUrl = thumbSource ? urlFor(thumbSource).url() : '';

  return (
    <button
      type="button"
      className="pdp-related-card"
      onClick={() => onSelect?.(product)}
    >
      <div className="pdp-related-thumb">
        {thumbUrl && (
          <img
            src={thumbUrl}
            alt={thumbSource?.alt || product.name}
            loading="lazy"
          />
        )}
      </div>
      <div className="pdp-related-body">
        <span className="pdp-related-category">
          {product.category || 'Otomasi Industri'}
        </span>
        <span className="pdp-related-name" title={product.name}>
          {product.name}
        </span>
        {product.summary && (
          <p className="pdp-related-summary" title={product.summary}>
            {product.summary}
          </p>
        )}
      </div>
    </button>
  );
};

export default ProductCard;
