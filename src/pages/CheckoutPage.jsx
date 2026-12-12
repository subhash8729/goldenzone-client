import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { orderService, paymentService } from '../services/api';
import SavedAddressModal from '../components/SavedAddressModal';
import { loadRazorpaySDK } from '../utils/razorpayLoader';
import {
  MapPin,
  Phone,
  Hash,
  LocateFixed,
  CheckCircle2,
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Loader2,
  Lock,
  RefreshCw,
  CreditCard,
  Banknote,
  Truck
} from 'lucide-react';

export default function CheckoutPage() {
  const { cart, total, clearCart } = useCart();
  const { isAuthenticated, user, openAuthModal } = useAuth();
  const navigate = useNavigate();

  // Checkout Wizard Step: 'delivery' | 'payment'
  const [step, setStep] = useState('delivery');

  // Minimal Checkout Form States (Primary Mobile, Delivery Address/Area, PIN Code)
  const [primaryMobile, setPrimaryMobile] = useState(user?.mobile_number || '');
  const [address, setAddress] = useState(user?.address || '');
  const [pincode, setPincode] = useState(user?.pincode || '');
  const hasPrefilledRef = useRef(false);

  // Preserve optional profile metadata silently for DB schema compatibility if saved
  const savedProfileMetaRef = useRef({
    full_name: user?.full_name && user.full_name !== 'Not Named' ? user.full_name : '',
    secondary_mobile: user?.secondary_mobile || null,
    state: user?.state || '',
    district: user?.district || '',
    city: user?.city || '',
    village: user?.village || ''
  });

  // Geolocation states
  const [coordinates, setCoordinates] = useState({ latitude: null, longitude: null });
  const [geoLoading, setGeoLoading] = useState(false);
  const [geoSuccess, setGeoSuccess] = useState(false);
  const [geoError, setGeoError] = useState('');

  // Saved Address Modal states
  const [savedData, setSavedData] = useState(null);
  const [isSavedModalOpen, setIsSavedModalOpen] = useState(false);

  // Payment states
  const [paymentMode, setPaymentMode] = useState('ONLINE'); // 'ONLINE' | 'COD'
  const [submitting, setSubmitting] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [pendingOrderInfo, setPendingOrderInfo] = useState(null);
  const [orderError, setOrderError] = useState('');

  // Critical concurrency & lifecycle guards
  const isSubmittingRef = useRef(false);
  const isVerifyingRef = useRef(false);
  const verificationStartedRef = useRef(false);
  const isMountedRef = useRef(true);
  const activeRazorpayRef = useRef(null);

  useEffect(() => {
    isMountedRef.current = true;
    loadRazorpaySDK().catch(() => {});
    return () => {
      isMountedRef.current = false;
      if (activeRazorpayRef.current && typeof activeRazorpayRef.current.close === 'function') {
        try {
          activeRazorpayRef.current.close();
        } catch {}
      }
    };
  }, []);

  useEffect(() => {
    if (!isAuthenticated) {
      openAuthModal();
    }
  }, [isAuthenticated, openAuthModal]);

  // Populate initial user details once without overwriting manual user edits
  useEffect(() => {
    if (!user) return;
    savedProfileMetaRef.current = {
      full_name: user.full_name && user.full_name !== 'Not Named' ? user.full_name : '',
      secondary_mobile: user.secondary_mobile || null,
      state: user.state || '',
      district: user.district || '',
      city: user.city || '',
      village: user.village || ''
    };
    if (!hasPrefilledRef.current) {
      if (user.mobile_number) setPrimaryMobile(user.mobile_number);
      if (user.address) setAddress(user.address);
      if (user.pincode) setPincode(user.pincode);
      hasPrefilledRef.current = true;
    }
  }, [user]);

  useEffect(() => {
    if (isAuthenticated) {
      orderService.getSavedAddress()
        .then((res) => {
          if (isMountedRef.current && res.data?.hasSavedDetails && res.data?.details) {
            setSavedData(res.data.details);
            setIsSavedModalOpen(true);
          }
        })
        .catch((err) => {
          console.log('No previous address or background fetch error:', err.message);
        });
    }
  }, [isAuthenticated]);

  const handleUseSavedDetails = () => {
    if (savedData) {
      if (savedData.mobile_number) setPrimaryMobile(savedData.mobile_number);
      if (savedData.address) setAddress(savedData.address);
      if (savedData.pincode) setPincode(savedData.pincode);
      savedProfileMetaRef.current = {
        full_name: savedData.full_name && savedData.full_name !== 'Not Named' ? savedData.full_name : savedProfileMetaRef.current.full_name,
        secondary_mobile: savedData.secondary_mobile || null,
        state: savedData.state || '',
        district: savedData.district || '',
        city: savedData.city || '',
        village: savedData.village || ''
      };
    }
    setIsSavedModalOpen(false);
  };

  const handleEnterNewDetails = () => {
    setIsSavedModalOpen(false);
  };

  const handleGetLocation = () => {
    if (!navigator.geolocation) {
      setGeoError('Geolocation is not supported by your browser.');
      return;
    }

    setGeoLoading(true);
    setGeoError('');
    setGeoSuccess(false);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        if (!isMountedRef.current) return;
        setCoordinates({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude
        });
        setGeoSuccess(true);
        setGeoLoading(false);
      },
      (error) => {
        if (!isMountedRef.current) return;
        setGeoLoading(false);
        if (error.code === error.PERMISSION_DENIED) {
          setGeoError('Location permission denied. Please enter your address and PIN code manually.');
        } else {
          setGeoError('Unable to fetch location. Please proceed with your address and PIN code.');
        }
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    );
  };

  const validateDeliveryStep = () => {
    setOrderError('');
    if (!isAuthenticated) {
      openAuthModal();
      return false;
    }
    if (cart.length === 0) {
      setOrderError('Your cart is empty. Please add products before checking out.');
      return false;
    }
    const cleanMobile = primaryMobile.replace(/\D/g, '').slice(-10);
    if (cleanMobile.length !== 10) {
      setOrderError('Please enter a valid 10-digit mobile number.');
      return false;
    }
    if (!address.trim()) {
      setOrderError('Please enter your delivery address or area.');
      return false;
    }
    if (!/^\d{6}$/.test(pincode.trim())) {
      setOrderError('Please enter a valid 6-digit PIN code.');
      return false;
    }
    return true;
  };

  const handleContinueToPayment = (e) => {
    e.preventDefault();
    if (validateDeliveryStep()) {
      setStep('payment');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Launch Razorpay Checkout Modal
  const launchRazorpayModal = (orderData) => {
    if (!orderData || isVerifyingRef.current) return;

    verificationStartedRef.current = false;

    const payable = Number(orderData.payableAmount ?? orderData.totalAmount);
    const isCod = orderData.paymentMode === 'COD';
    const meta = savedProfileMetaRef.current;

    const options = {
      key: orderData.razorpayKeyId,
      amount: Math.round(payable * 100),
      currency: orderData.currency || 'INR',
      name: 'Golden Zone',
      description: isCod
        ? `Order #${orderData.orderNumber} (₹${payable} COD Advance)`
        : `Order #${orderData.orderNumber} (Full Payment)`,
      image: 'https://res.cloudinary.com/dgxaol7mz/image/upload/v1789872272/ChatGPT_Image_Sep_19_2026_11_08_00_AM_nrqbem.png',
      order_id: orderData.razorpayOrderId,
      prefill: {
        name: meta.full_name || undefined,
        contact: primaryMobile.replace(/\D/g, '').slice(-10)
      },
      theme: {
        color: '#510193'
      },
      modal: {
        ondismiss: function () {
          if (verificationStartedRef.current) {
            return;
          }
          isSubmittingRef.current = false;
          if (isMountedRef.current) {
            setSubmitting(false);
            setPendingOrderInfo(orderData);
            setOrderError('Payment was not completed. Click "Retry Payment" to finish your order.');
          }
          paymentService.reportPaymentFailed({
            razorpay_order_id: orderData.razorpayOrderId,
            error_description: 'Checkout modal cancelled by customer'
          }).catch(() => {});
        }
      },
      handler: async function (response) {
        if (verificationStartedRef.current) return;
        verificationStartedRef.current = true;
        isVerifyingRef.current = true;

        if (isMountedRef.current) {
          setVerifying(true);
          setOrderError('');
        }

        try {
          const verifyRes = await paymentService.verifyPayment({
            razorpay_order_id: response.razorpay_order_id,
            razorpay_payment_id: response.razorpay_payment_id,
            razorpay_signature: response.razorpay_signature
          });

          if (verifyRes.data?.success) {
            clearCart();
            const confirmedNumber = verifyRes.data?.orderNumber || orderData.orderNumber;
            navigate(`/orders/${confirmedNumber}?confirmed=1`);
          } else {
            if (isMountedRef.current) {
              setOrderError(verifyRes.data?.message || 'Payment verification failed. Please contact support.');
            }
          }
        } catch (vErr) {
          if (isMountedRef.current) {
            setOrderError(
              vErr.response?.data?.message ||
                'Payment verification error. If money was debited, your order will be confirmed shortly.'
            );
          }
        } finally {
          isVerifyingRef.current = false;
          isSubmittingRef.current = false;
          if (isMountedRef.current) {
            setVerifying(false);
            setSubmitting(false);
          }
        }
      }
    };

    try {
      if (window.Razorpay) {
        const rzp = new window.Razorpay(options);
        activeRazorpayRef.current = rzp;

        rzp.on('payment.failed', function (resp) {
          if (verificationStartedRef.current) return;
          isSubmittingRef.current = false;
          if (isMountedRef.current) {
            setSubmitting(false);
            setPendingOrderInfo(orderData);
            const errMsg = resp.error?.description || 'Payment was declined. Please retry with another method.';
            setOrderError(errMsg);
          }
          paymentService.reportPaymentFailed({
            razorpay_order_id: orderData.razorpayOrderId,
            razorpay_payment_id: resp.error?.metadata?.payment_id,
            error_code: resp.error?.code,
            error_description: resp.error?.description || 'Payment failed'
          }).catch(() => {});
        });

        rzp.open();
      } else {
        isSubmittingRef.current = false;
        if (isMountedRef.current) {
          setSubmitting(false);
          setOrderError('Unable to initialize Razorpay checkout. Please refresh and try again.');
        }
      }
    } catch {
      isSubmittingRef.current = false;
      if (isMountedRef.current) {
        setSubmitting(false);
        setOrderError('Failed to open payment gateway. Please try again.');
      }
    }
  };

  const handleSubmitOrder = async (e) => {
    if (e) e.preventDefault();

    if (isSubmittingRef.current || isVerifyingRef.current) {
      return;
    }

    if (!validateDeliveryStep()) {
      setStep('delivery');
      return;
    }

    isSubmittingRef.current = true;
    setSubmitting(true);

    try {
      const scriptLoaded = await loadRazorpaySDK();
      if (!scriptLoaded) {
        if (isMountedRef.current) {
          setOrderError('Could not load Razorpay SDK. Please check your connection and try again.');
          setSubmitting(false);
        }
        isSubmittingRef.current = false;
        return;
      }

      const meta = savedProfileMetaRef.current;
      const orderPayload = {
        payment_mode: paymentMode,
        primary_mobile: primaryMobile.replace(/\D/g, '').slice(-10),
        address: address.trim(),
        pincode: pincode.trim(),
        latitude: coordinates.latitude,
        longitude: coordinates.longitude,
        ...(meta.full_name ? { full_name: meta.full_name } : {}),
        ...(meta.secondary_mobile ? { secondary_mobile: meta.secondary_mobile } : {}),
        ...(meta.state ? { state: meta.state } : {}),
        ...(meta.district ? { district: meta.district } : {}),
        ...(meta.city ? { city: meta.city } : {}),
        ...(meta.village ? { village: meta.village } : {}),
        items: cart.map((c) => ({
          product_id: c.id,
          quantity: c.quantity
        }))
      };

      const res = await orderService.createOrder(orderPayload);

      if (res.data?.success && res.data?.order) {
        const orderData = res.data.order;
        if (isMountedRef.current) {
          setPendingOrderInfo(orderData);
        }
        launchRazorpayModal(orderData);
      } else {
        if (isMountedRef.current) {
          setOrderError(res.data?.message || 'Failed to initiate order. Please try again.');
          setSubmitting(false);
        }
        isSubmittingRef.current = false;
      }
    } catch (err) {
      if (isMountedRef.current) {
        setOrderError(err.response?.data?.message || 'Error processing checkout. Please check item availability.');
        setSubmitting(false);
      }
      isSubmittingRef.current = false;
    }
  };

  const handleRetryPayment = () => {
    if (!pendingOrderInfo || isSubmittingRef.current || isVerifyingRef.current) return;
    isSubmittingRef.current = true;
    setSubmitting(true);
    setOrderError('');
    launchRazorpayModal(pendingOrderInfo);
  };

  if (cart.length === 0) {
    return (
      <div style={{ maxWidth: '540px', margin: '60px auto', padding: '0 16px', textAlign: 'center' }}>
        <h1 style={{ fontSize: '1.35rem', color: 'var(--color-primary)', fontWeight: 800, marginBottom: '8px' }}>
          Your Bag is Empty
        </h1>
        <p style={{ color: 'var(--color-text-secondary)', marginBottom: '20px', fontSize: '0.86rem' }}>
          Add jewellery items to your bag before checking out.
        </p>
        <button type="button" onClick={() => navigate('/shop')} className="btn-purple">
          Explore Collection
        </button>
      </div>
    );
  }

  const codAdvance = Math.min(total, 200);
  const codRemaining = Math.max(0, total - codAdvance);
  const payableNow = paymentMode === 'COD' ? codAdvance : total;

  return (
    <div style={{ maxWidth: '580px', margin: '0 auto', padding: '16px 14px 56px' }}>
      <SavedAddressModal
        isOpen={isSavedModalOpen}
        savedData={savedData}
        onUseSaved={handleUseSavedDetails}
        onEnterNew={handleEnterNewDetails}
      />

      {/* Top Back & Title */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '18px' }}>
        <button
          type="button"
          onClick={() => (step === 'payment' ? setStep('delivery') : navigate(-1))}
          aria-label="Go back"
          style={{
            background: 'none',
            border: 'none',
            color: 'var(--color-primary)',
            cursor: 'pointer',
            padding: '6px',
            display: 'flex',
            alignItems: 'center'
          }}
        >
          <ArrowLeft size={20} strokeWidth={2.2} aria-hidden="true" />
        </button>
        <h1 style={{ fontSize: '1.25rem', color: 'var(--color-text-primary)', fontWeight: 800 }}>
          {step === 'delivery' ? 'Checkout & Delivery' : 'Select Payment Method'}
        </h1>
      </div>

      {/* 3-Step Indicator (Delivery -> Payment -> Confirm) */}
      <nav aria-label="Checkout progress" style={{ marginBottom: '20px' }}>
        <ol
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            listStyle: 'none',
            padding: '0 8px',
            margin: 0
          }}
        >
          {[
            { id: 'delivery', num: 1, label: 'Delivery' },
            { id: 'payment', num: 2, label: 'Payment' },
            { id: 'confirm', num: 3, label: 'Confirm' }
          ].map((s, idx) => {
            const isActive = step === s.id;
            const isCompleted = step === 'payment' && s.id === 'delivery';
            return (
              <React.Fragment key={s.id}>
                <li
                  aria-current={isActive ? 'step' : undefined}
                  style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}
                >
                  <div
                    style={{
                      width: '28px',
                      height: '28px',
                      borderRadius: '50%',
                      backgroundColor: isActive || isCompleted ? 'var(--color-primary)' : 'var(--color-border)',
                      color: isActive || isCompleted ? 'var(--color-white)' : 'var(--color-text-secondary)',
                      fontSize: '0.78rem',
                      fontWeight: 800,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    {isCompleted ? '✓' : s.num}
                  </div>
                  <span
                    style={{
                      fontSize: '0.72rem',
                      fontWeight: isActive || isCompleted ? 700 : 500,
                      color: isActive || isCompleted ? 'var(--color-primary)' : 'var(--color-text-secondary)'
                    }}
                  >
                    {s.label}
                  </span>
                </li>
                {idx < 2 && (
                  <li aria-hidden="true" style={{ flex: 1, height: '1.5px', backgroundColor: 'var(--color-border)', margin: '0 8px 18px' }} />
                )}
              </React.Fragment>
            );
          })}
        </ol>
      </nav>

      {/* Error Alert */}
      {orderError && (
        <div
          role="alert"
          style={{
            backgroundColor: 'var(--color-surface-purple)',
            border: '1px solid var(--color-primary)',
            color: 'var(--color-text-primary)',
            fontSize: '0.84rem',
            padding: '10px 14px',
            borderRadius: '12px',
            marginBottom: '16px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}
        >
          <AlertCircle size={18} color="var(--color-primary)" style={{ flexShrink: 0 }} aria-hidden="true" />
          <span>{orderError}</span>
        </div>
      )}

      {/* STEP 1: DELIVERY DETAILS */}
      {step === 'delivery' && (
        <form onSubmit={handleContinueToPayment}>
          <div
            style={{
              backgroundColor: 'var(--color-white)',
              borderRadius: '18px',
              border: '1px solid var(--color-border)',
              padding: '20px 16px',
              boxShadow: '0 4px 16px rgba(81, 1, 147, 0.04)',
              marginBottom: '18px'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
              <Truck size={18} color="var(--color-primary)" aria-hidden="true" />
              <h2 style={{ fontSize: '1.05rem', color: 'var(--color-text-primary)', fontWeight: 800 }}>
                Delivery Details
              </h2>
            </div>

            <div style={{ display: 'grid', gap: '14px' }}>
              {/* Mobile Number */}
              <div>
                <label
                  htmlFor="checkout-mobile"
                  style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: 'var(--color-text-primary)', marginBottom: '6px' }}
                >
                  Mobile Number
                </label>
                <div className="gz-input-wrap">
                  <Phone size={17} color="var(--color-text-secondary)" aria-hidden="true" />
                  <span style={{ fontSize: '0.92rem', fontWeight: 700, color: 'var(--color-primary)' }}>+91</span>
                  <input
                    id="checkout-mobile"
                    name="mobile"
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel-national"
                    maxLength={10}
                    required
                    value={primaryMobile}
                    onChange={(e) => setPrimaryMobile(e.target.value.replace(/\D/g, ''))}
                    placeholder="10-digit mobile number"
                    className="gz-input"
                  />
                </div>
              </div>

              {/* Address / Area */}
              <div>
                <label
                  htmlFor="checkout-address"
                  style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: 'var(--color-text-primary)', marginBottom: '6px' }}
                >
                  Address
                </label>
                <div className="gz-input-wrap" style={{ alignItems: 'flex-start', paddingTop: '4px', paddingBottom: '4px' }}>
                  <MapPin size={17} color="var(--color-text-secondary)" style={{ marginTop: '12px', flexShrink: 0 }} aria-hidden="true" />
                  <textarea
                    id="checkout-address"
                    name="address"
                    rows={2}
                    required
                    autoComplete="street-address"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="House / Street / Colony / Area"
                    className="gz-input"
                    style={{ resize: 'vertical', minHeight: '44px' }}
                  />
                </div>
              </div>

              {/* PIN Code */}
              <div>
                <label
                  htmlFor="checkout-pincode"
                  style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: 'var(--color-text-primary)', marginBottom: '6px' }}
                >
                  PIN Code
                </label>
                <div className="gz-input-wrap">
                  <Hash size={17} color="var(--color-text-secondary)" aria-hidden="true" />
                  <input
                    id="checkout-pincode"
                    name="pincode"
                    type="text"
                    inputMode="numeric"
                    autoComplete="postal-code"
                    maxLength={6}
                    required
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value.replace(/\D/g, ''))}
                    placeholder="6-digit PIN"
                    className="gz-input"
                  />
                </div>
              </div>

              {/* Minimal Use Current Location button */}
              <div style={{ textAlign: 'center', marginTop: '4px' }}>
                <button
                  type="button"
                  onClick={handleGetLocation}
                  disabled={geoLoading}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                    minHeight: '42px',
                    padding: '8px 20px',
                    borderRadius: '9999px',
                    border: geoSuccess ? '1.5px solid var(--color-primary)' : '1px solid var(--color-border)',
                    backgroundColor: geoSuccess ? 'var(--color-surface-purple)' : 'var(--color-bg-light)',
                    color: geoSuccess ? 'var(--color-primary)' : 'var(--color-text-primary)',
                    fontSize: '0.82rem',
                    fontWeight: 700,
                    cursor: geoLoading ? 'wait' : 'pointer'
                  }}
                >
                  {geoLoading ? (
                    <>
                      <Loader2 size={15} className="animate-spin" aria-hidden="true" /> Locating...
                    </>
                  ) : geoSuccess ? (
                    <>
                      <CheckCircle2 size={15} aria-hidden="true" /> Current Location Attached
                    </>
                  ) : (
                    <>
                      <LocateFixed size={15} color="var(--color-primary)" aria-hidden="true" /> Use Current Location
                    </>
                  )}
                </button>
                {geoError && (
                  <p style={{ fontSize: '0.74rem', color: 'var(--color-primary)', fontWeight: 600, marginTop: '6px' }}>{geoError}</p>
                )}
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="btn-purple"
            style={{
              width: '100%',
              minHeight: '50px',
              fontSize: '0.94rem',
              fontWeight: 700,
              boxShadow: '0 6px 18px rgba(81, 1, 147, 0.22)'
            }}
          >
            Continue to Payment <ArrowRight size={17} aria-hidden="true" />
          </button>
        </form>
      )}

      {/* STEP 2: SELECT PAYMENT METHOD */}
      {step === 'payment' && (
        <form onSubmit={handleSubmitOrder}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '20px' }}>
            {/* Option 1: Pay Online */}
            <label
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '14px',
                backgroundColor: paymentMode === 'ONLINE' ? 'var(--color-surface-purple)' : 'var(--color-white)',
                border: paymentMode === 'ONLINE' ? '2px solid var(--color-primary)' : '1px solid var(--color-border)',
                borderRadius: '16px',
                padding: '16px',
                cursor: 'pointer'
              }}
            >
              <input
                type="radio"
                name="payment_mode"
                value="ONLINE"
                checked={paymentMode === 'ONLINE'}
                onChange={() => setPaymentMode('ONLINE')}
                style={{ accentColor: '#510193', width: '18px', height: '18px', flexShrink: 0 }}
              />
              <CreditCard size={22} color="var(--color-primary)" style={{ flexShrink: 0 }} aria-hidden="true" />
              <div style={{ flex: 1 }}>
                <span style={{ display: 'block', fontSize: '0.94rem', fontWeight: 800, color: 'var(--color-text-primary)' }}>
                  Pay Online
                </span>
                <span style={{ display: 'block', fontSize: '0.78rem', color: 'var(--color-text-secondary)', marginTop: '2px' }}>
                  UPI, Cards, Net Banking
                </span>
              </div>
            </label>

            {/* Option 2: Cash on Delivery */}
            <label
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '14px',
                backgroundColor: paymentMode === 'COD' ? 'var(--color-surface-purple)' : 'var(--color-white)',
                border: paymentMode === 'COD' ? '2px solid var(--color-primary)' : '1px solid var(--color-border)',
                borderRadius: '16px',
                padding: '16px',
                cursor: 'pointer'
              }}
            >
              <input
                type="radio"
                name="payment_mode"
                value="COD"
                checked={paymentMode === 'COD'}
                onChange={() => setPaymentMode('COD')}
                style={{ accentColor: '#510193', width: '18px', height: '18px', flexShrink: 0 }}
              />
              <Banknote size={22} color="var(--color-primary)" style={{ flexShrink: 0 }} aria-hidden="true" />
              <div style={{ flex: 1 }}>
                <span style={{ display: 'block', fontSize: '0.94rem', fontWeight: 800, color: 'var(--color-text-primary)' }}>
                  Cash on Delivery
                </span>
                <span style={{ display: 'block', fontSize: '0.78rem', color: 'var(--color-text-secondary)', marginTop: '2px' }}>
                  Pay ₹{codAdvance} now, rest on delivery
                </span>
              </div>
            </label>
          </div>

          {/* Simple Amount Summary */}
          <div
            style={{
              borderTop: '1px solid var(--color-border)',
              borderBottom: '1px solid var(--color-border)',
              padding: '14px 4px',
              marginBottom: '20px'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <span style={{ fontSize: '0.94rem', fontWeight: 700, color: 'var(--color-text-primary)' }}>Total Amount</span>
              <span style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--color-primary)' }}>
                ₹{total.toLocaleString('en-IN')}
              </span>
            </div>
            {paymentMode === 'COD' && codRemaining > 0 && (
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', color: 'var(--color-text-secondary)', marginTop: '6px' }}>
                <span>Payable now (₹{codAdvance}) + On delivery (₹{codRemaining.toLocaleString('en-IN')})</span>
              </div>
            )}
          </div>

          {/* Action CTA */}
          {pendingOrderInfo && orderError ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <button
                type="button"
                onClick={handleRetryPayment}
                disabled={submitting || verifying}
                className="btn-purple"
                style={{ width: '100%', minHeight: '50px', fontSize: '0.94rem', fontWeight: 700 }}
              >
                <RefreshCw size={16} aria-hidden="true" /> Retry Payment (₹{(pendingOrderInfo.payableAmount || payableNow).toLocaleString('en-IN')})
              </button>
              <button
                type="submit"
                disabled={submitting || verifying}
                className="btn-outline"
                style={{ width: '100%', minHeight: '44px', fontSize: '0.84rem' }}
              >
                Start New Payment Session
              </button>
            </div>
          ) : (
            <button
              type="submit"
              disabled={submitting || verifying}
              className="btn-purple"
              style={{
                width: '100%',
                minHeight: '50px',
                fontSize: '0.96rem',
                fontWeight: 700,
                boxShadow: '0 6px 18px rgba(81, 1, 147, 0.22)'
              }}
            >
              {verifying ? (
                <>
                  <Loader2 size={16} className="animate-spin" aria-hidden="true" /> Verifying Payment...
                </>
              ) : submitting ? (
                <>
                  <Loader2 size={16} className="animate-spin" aria-hidden="true" /> Opening Payment...
                </>
              ) : (
                <>
                  <Lock size={16} aria-hidden="true" /> Pay ₹{payableNow.toLocaleString('en-IN')}
                </>
              )}
            </button>
          )}
        </form>
      )}
    </div>
  );
}
