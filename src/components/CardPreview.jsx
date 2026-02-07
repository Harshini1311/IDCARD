import React, { forwardRef } from 'react';
import Barcode from 'react-barcode';
import { User, ShieldCheck } from 'lucide-react';
import './CardPreview.css';

const CardPreview = forwardRef(({ data, scale = 0.6, elementId = "id-card-element" }, ref) => {
  const {
    fullName,
    role,
    idNumber,
    dob,
    phone,
    address,
    photo,
    showBarcode
  } = data;

  // Calculate container height based on scale to reserve space
  // Base height is 638px
  const containerHeight = 638 * scale;

  return (
    <div className="card-preview-wrapper" style={{ height: containerHeight + 40 }}>
      {/* 
         The wrapper applies the scale transform. 
         We scale the container holding the card.
      */}
      <div
        className="id-card-container"
        style={{ transform: `scale(${scale})` }}
      >
        {/* The card itself has fixed dimensions: 1011 x 638 */}
        <div className="id-card" ref={ref} id={elementId}>
          <div className="card-bg"></div>

          <div className="card-content">
            <header className="card-header">
              <div className="brand">
                <div className="brand-icon">
                  <ShieldCheck size={28} strokeWidth={2.5} />
                </div>
                <span className="brand-title">Corp ID</span>
              </div>
              <div className="card-type-badge">Identity Card</div>
            </header>

            <div className="card-body">
              <div className="photo-frame">
                {photo ? (
                  <img src={photo} alt="User" className="photo-img" />
                ) : (
                  <div className="photo-placeholder">
                    <User size={64} opacity={0.5} />
                  </div>
                )}
              </div>

              <div className="info-col">
                <div className="user-identity">
                  <h2 className="user-name">{fullName || 'YOUR NAME'}</h2>
                  <p className="user-role">{role || 'ROLE / TITLE'}</p>
                </div>

                <div className="attributes-grid">
                  <div className="attr-row">
                    <span className="attr-label">ID NO.</span>
                    <span className="attr-value">{idNumber || '00000000'}</span>
                  </div>
                  <div className="attr-row">
                    <span className="attr-label">DOB</span>
                    <span className="attr-value">{dob || 'YYYY-MM-DD'}</span>
                  </div>
                  <div className="attr-row">
                    <span className="attr-label">PHONE</span>
                    <span className="attr-value">{phone || '+1 234 567 890'}</span>
                  </div>
                  <div className="attr-row">
                    <span className="attr-label">ADDR</span>
                    <span className="attr-value address">{address || '123 Street Name, City, Country'}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="card-footer">
              {showBarcode && idNumber ? (
                <Barcode
                  value={idNumber}
                  width={2}
                  height={50}
                  fontSize={14}
                  displayValue={true}
                  margin={0}
                  background="transparent"
                  fontOptions="bold"
                />
              ) : (
                <div style={{ height: 50 }}></div> // spacer
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});

CardPreview.displayName = 'CardPreview';

export default CardPreview;
