import React from 'react';
import { MapPin, Check, X } from 'lucide-react';

export default function SavedAddressModal({ isOpen, savedData, onUseSaved, onEnterNew }) {
  if (!isOpen || !savedData) return null;

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      zIndex: 90,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '16px'
    }}>
      {/* Dim backdrop */}
      <div
        className="animate-fade-in"
        onClick={onEnterNew}
        style={{
          position: 'fixed',
          inset: 0,
          backgroundColor: 'rgba(36, 32, 42, 0.55)',
          backdropFilter: 'blur(2px)'
        }}
      />

      {/* Card Content */}
      <div className="animate-modal-pop" style={{
        position: 'relative',
        width: '100%',
        maxWidth: '420px',
        backgroundColor: 'var(--color-white)',
        borderRadius: '16px',
        boxShadow: '0 16px 36px rgba(81, 1, 147, 0.16)',
        border: '1px solid var(--color-border)',
        overflow: 'hidden',
        zIndex: 91
      }}>
        {/* Header */}
        <div style={{
          backgroundColor: 'var(--color-bg-light)',
          padding: '16px 20px',
          borderBottom: '1px solid var(--color-border)',
          display: 'flex',
          alignItems: 'center',
          gap: '10px'
        }}>
          <div style={{
            width: '36px',
            height: '36px',
            borderRadius: '50%',
            backgroundColor: 'var(--color-surface-purple)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--color-primary)'
          }}>
            <MapPin size={20} aria-hidden="true" />
          </div>
          <div>
            <h4 style={{ fontFamily: '"Plus Jakarta Sans", system-ui, -apple-system, sans-serif', fontSize: '1rem', fontWeight: 700, color: 'var(--color-primary)' }}>
              Previous Delivery Details Found
            </h4>
            <p style={{ fontSize: '0.76rem', color: 'var(--color-text-secondary)' }}>
              We found your saved address from a previous order.
            </p>
          </div>
        </div>

        {/* Saved Address Preview */}
        <div style={{ padding: '18px 20px' }}>
          <p style={{ fontSize: '0.85rem', color: 'var(--color-text-primary)', marginBottom: '10px' }}>
            We found your previous delivery details. Use them?
          </p>

          <div style={{
            backgroundColor: 'var(--color-bg-light)',
            border: '1px solid var(--color-border)',
            borderRadius: '10px',
            padding: '12px 14px',
            fontSize: '0.82rem',
            color: 'var(--color-text-primary)',
            lineHeight: 1.5,
            marginBottom: '18px'
          }}>
            {savedData.full_name && savedData.full_name !== 'Not Named' && savedData.full_name !== 'Customer' && (
              <p><strong>Name:</strong> {savedData.full_name}</p>
            )}
            {savedData.mobile_number && <p><strong>Mobile:</strong> +91 {savedData.mobile_number}</p>}
            <p><strong>Address:</strong> {savedData.address}</p>
            <p><strong>PIN Code:</strong> {savedData.pincode}</p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <button
              type="button"
              onClick={onUseSaved}
              className="btn-purple"
              style={{
                width: '100%',
                padding: '12px',
                fontSize: '0.88rem',
                fontWeight: 700
              }}
            >
              <Check size={16} aria-hidden="true" /> USE SAVED DETAILS
            </button>

            <button
              type="button"
              onClick={onEnterNew}
              style={{
                width: '100%',
                backgroundColor: 'transparent',
                color: 'var(--color-text-secondary)',
                border: '1px solid var(--color-border)',
                padding: '10px',
                borderRadius: '9999px',
                fontSize: '0.84rem',
                fontWeight: 600,
                cursor: 'pointer'
              }}
            >
              ENTER NEW DETAILS
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
