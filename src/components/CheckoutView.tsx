import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Copy,
  MessageCircle,
  Minus,
  Plus,
  ShieldAlert,
  Trash2,
} from 'lucide-react';
import { buildWhatsAppUrl, NIGERIAN_STATES, STORE_CONFIG } from '../data/catalog';
import { CartItem, CustomerOrderInfo } from '../types/shop';
import { ResilientImage } from './BrandMark';

interface CheckoutViewProps {
  items: CartItem[];
  onUpdateQuantity: (cartKey: string, delta: number) => void;
  onRemoveItem: (cartKey: string) => void;
  onBackToShop: () => void;
}

type CheckoutStep = 'review' | 'customer' | 'confirm' | 'submitted';

export const CheckoutView: React.FC<CheckoutViewProps> = ({
  items,
  onUpdateQuantity,
  onRemoveItem,
  onBackToShop,
}) => {
  const [step, setStep] = useState<CheckoutStep>('review');
  const [customer, setCustomer] = useState<CustomerOrderInfo>({
    fullName: '',
    phone: '',
    whatsappNumber: '',
    email: '',
    state: '',
    city: '',
    address: '',
    instructions: '',
  });
  const [errors, setErrors] = useState<
    Partial<Record<keyof CustomerOrderInfo | 'confirm', string>>
  >({});
  const [confirmedDetails, setConfirmedDetails] = useState(false);
  const [orderReference, setOrderReference] = useState('');
  const [preparedSummary, setPreparedSummary] = useState('');
  const [whatsappLink, setWhatsappLink] = useState('');
  const [copied, setCopied] = useState(false);

  const totalUnits = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const validateCustomerForm = (): boolean => {
    const newErrors: Partial<Record<keyof CustomerOrderInfo, string>> = {};
    if (!customer.fullName.trim() || customer.fullName.trim().length < 2) {
      newErrors.fullName = 'Please enter your full name.';
    }
    const cleanPhone = customer.phone.replace(/[^\d+]/g, '');
    if (!cleanPhone || cleanPhone.length < 8) {
      newErrors.phone = 'Please enter a valid phone number.';
    }
    if (!customer.state) {
      newErrors.state = 'Please select your delivery state.';
    }
    if (!customer.city.trim()) {
      newErrors.city = 'Please enter your city or town.';
    }
    if (!customer.address.trim() || customer.address.trim().length < 6) {
      newErrors.address = 'Please provide your full street delivery address.';
    }
    if (customer.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email.trim())) {
      newErrors.email = 'Please enter a valid email address or leave blank.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleContinueToConfirmation = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateCustomerForm()) {
      setStep('confirm');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePlaceOrder = () => {
    if (items.length === 0) {
      setStep('review');
      return;
    }
    if (!validateCustomerForm()) {
      setStep('customer');
      return;
    }
    if (!confirmedDetails) {
      setErrors({ confirm: 'Please tick the confirmation box to verify your enquiry details.' });
      return;
    }

    const randomCode = Math.floor(1000 + Math.random() * 9000);
    const ref = `ETH-${new Date().getFullYear()}-${randomCode}`;

    const itemLines = items
      .map(
        (item, index) =>
          `${index + 1}. ${item.name} — Texture: ${item.texture} | Length: ${item.selectedLength}" | Shade: ${item.selectedColour} | Lace: ${item.laceType} | Qty: ${item.quantity}`
      )
      .join('\n');

    const message = [
      `ETHEL LUXURY HAIR STUDIO — ORDER ENQUIRY`,
      `Enquiry Reference: ${ref}`,
      ``,
      `CUSTOMER & DELIVERY INFORMATION`,
      `Full Name: ${customer.fullName.trim()}`,
      `Phone Number: ${customer.phone.trim()}`,
      customer.whatsappNumber.trim()
        ? `WhatsApp Number: ${customer.whatsappNumber.trim()}`
        : null,
      customer.email.trim() ? `Email Address: ${customer.email.trim()}` : null,
      `State: ${customer.state}`,
      `City / Town: ${customer.city.trim()}`,
      `Delivery Address: ${customer.address.trim()}`,
      customer.instructions.trim()
        ? `Additional Instructions: ${customer.instructions.trim()}`
        : null,
      ``,
      `SELECTED WIGS (${totalUnits} Unit${totalUnits === 1 ? '' : 's'})`,
      itemLines,
      ``,
      `Please confirm pricing, unit availability, delivery fee, and payment instructions. Thank you!`,
    ]
      .filter((line): line is string => line !== null)
      .join('\n');

    const url = buildWhatsAppUrl(message);
    setOrderReference(ref);
    setPreparedSummary(message);
    setWhatsappLink(url);
    setStep('submitted');
    window.scrollTo({ top: 0, behavior: 'smooth' });

    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(preparedSummary);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  if (items.length === 0 && step !== 'submitted') {
    return (
      <section className="py-20 bg-[#FBF8F5] min-h-[70vh]">
        <div className="max-w-xl mx-auto px-4 text-center">
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#26181A]">
            Your Shopping Bag Is Empty
          </h1>
          <p className="mt-3 text-sm text-[#6B5356]">
            Select at least one wig from our catalogue before completing your order enquiry.
          </p>
          <button
            type="button"
            onClick={onBackToShop}
            className="mt-6 px-7 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white bg-[#8F2D49] hover:bg-[#74223A] rounded-full cursor-pointer min-h-[44px]"
          >
            Browse Luxury Wigs
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="py-10 sm:py-16 bg-[#FBF8F5] min-h-[80vh]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {step !== 'submitted' && (
          <button
            type="button"
            onClick={onBackToShop}
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#8C6D3F] hover:text-[#8F2D49] transition-colors cursor-pointer mb-4"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Continue Browsing</span>
          </button>
        )}

        <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#26181A]">
          {step === 'submitted' ? 'Order Enquiry Prepared' : 'Studio Order Enquiry'}
        </h1>
        <p className="mt-1.5 text-xs sm:text-sm text-[#6B5356]">
          {STORE_CONFIG.enquiryNotice}
        </p>

        {/* Step Indicator */}
        {step !== 'submitted' && (
          <nav aria-label="Checkout Steps" className="mt-7 grid grid-cols-3 gap-2 sm:gap-4">
            {[
              { id: 'review', label: '1. Review Wigs' },
              { id: 'customer', label: '2. Your Details' },
              { id: 'confirm', label: '3. Confirm & Send' },
            ].map((s, idx) => {
              const stepOrder = ['review', 'customer', 'confirm'];
              const currentIdx = stepOrder.indexOf(step);
              const isDone = idx < currentIdx;
              const isCurrent = s.id === step;
              return (
                <button
                  key={s.id}
                  type="button"
                  disabled={idx > currentIdx}
                  onClick={() => {
                    if (idx < currentIdx) setStep(s.id as CheckoutStep);
                  }}
                  className={`py-2.5 px-3 rounded-lg text-xs font-semibold border text-center transition-colors ${
                    isCurrent
                      ? 'bg-[#8F2D49] text-white border-[#8F2D49]'
                      : isDone
                      ? 'bg-[#F4ECE6] text-[#26181A] border-[#B89352]/40 cursor-pointer'
                      : 'bg-white text-[#9A8588] border-[#B89352]/15 cursor-not-allowed'
                  }`}
                >
                  {s.label}
                </button>
              );
            })}
          </nav>
        )}

        {/* ================================================================
            STEP 1: REVIEW SELECTED WIGS (PRICE-FREE)
        ================================================================ */}
        {step === 'review' && (
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-4">
              {items.map((item) => (
                <div
                  key={item.cartKey}
                  className="flex gap-4 p-4 bg-white rounded-xl border border-[#B89352]/20"
                >
                  <div className="w-20 h-24 rounded-lg overflow-hidden bg-[#F4ECE6] shrink-0">
                    <ResilientImage
                      src={item.image}
                      alt={item.name}
                      fallbackTitle={item.name}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h2 className="font-serif text-lg font-semibold text-[#26181A]">
                          {item.name}
                        </h2>
                        <p className="text-xs text-[#6B5356]">
                          Length: {item.selectedLength}&quot; · Shade: {item.selectedColour}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.cartKey)}
                        className="text-[#9A8588] hover:text-[#8F2D49] p-1 cursor-pointer"
                        aria-label={`Remove ${item.name}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between gap-3">
                      <div className="inline-flex items-center border border-[#B89352]/35 rounded-lg bg-[#FBF8F5]">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.cartKey, -1)}
                          className="p-1.5 hover:bg-[#F4ECE6] cursor-pointer min-w-[34px] min-h-[34px] flex items-center justify-center"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-3 text-xs font-semibold tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.cartKey, 1)}
                          className="p-1.5 hover:bg-[#F4ECE6] cursor-pointer min-w-[34px] min-h-[34px] flex items-center justify-center"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <span className="text-xs uppercase tracking-[0.12em] text-[#8C6D3F] font-semibold">
                        Enquire for Price
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="lg:col-span-5 bg-white p-6 rounded-2xl border border-[#B89352]/25 space-y-4">
              <h2 className="font-serif text-2xl font-semibold text-[#26181A]">Enquiry Summary</h2>
              <div className="space-y-2.5 text-sm border-y border-[#B89352]/20 py-4">
                <div className="flex justify-between">
                  <span className="text-[#6B5356]">Selected Units</span>
                  <span className="font-semibold tabular-nums">
                    {totalUnits} Unit{totalUnits === 1 ? '' : 's'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#6B5356]">Pricing &amp; Quote</span>
                  <span className="text-xs font-semibold text-[#8F2D49]">
                    Confirmed on WhatsApp
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setStep('customer');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="w-full py-3.5 px-6 text-sm font-semibold text-white bg-[#8F2D49] hover:bg-[#74223A] rounded-full transition-all active:scale-[0.98] cursor-pointer min-h-[46px]"
              >
                Continue to Customer Information
              </button>
            </div>
          </div>
        )}

        {/* ================================================================
            STEP 2: CUSTOMER INFORMATION FORM
        ================================================================ */}
        {step === 'customer' && (
          <form
            onSubmit={handleContinueToConfirmation}
            noValidate
            className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
          >
            <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-2xl border border-[#B89352]/25 space-y-5">
              <h2 className="font-serif text-2xl font-semibold text-[#26181A]">
                Customer &amp; Delivery Details
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label
                    htmlFor="cust-name"
                    className="block text-xs font-semibold text-[#26181A] mb-1.5"
                  >
                    Full Name <span className="text-[#8F2D49]">*</span>
                  </label>
                  <input
                    id="cust-name"
                    type="text"
                    required
                    value={customer.fullName}
                    onChange={(e) => setCustomer({ ...customer, fullName: e.target.value })}
                    placeholder="e.g. Amara Okafor"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FBF8F5] border border-[#B89352]/35 rounded-lg focus:outline-none focus:border-[#8F2D49] min-h-[44px]"
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs text-[#8F2D49]">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="cust-phone"
                    className="block text-xs font-semibold text-[#26181A] mb-1.5"
                  >
                    Phone Number <span className="text-[#8F2D49]">*</span>
                  </label>
                  <input
                    id="cust-phone"
                    type="tel"
                    required
                    value={customer.phone}
                    onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
                    placeholder="e.g. 0803 123 4567"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FBF8F5] border border-[#B89352]/35 rounded-lg focus:outline-none focus:border-[#8F2D49] min-h-[44px]"
                  />
                  {errors.phone && <p className="mt-1 text-xs text-[#8F2D49]">{errors.phone}</p>}
                </div>

                <div>
                  <label
                    htmlFor="cust-whatsapp"
                    className="block text-xs font-semibold text-[#26181A] mb-1.5"
                  >
                    WhatsApp Number (if different)
                  </label>
                  <input
                    id="cust-whatsapp"
                    type="tel"
                    value={customer.whatsappNumber}
                    onChange={(e) => setCustomer({ ...customer, whatsappNumber: e.target.value })}
                    placeholder="Optional"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FBF8F5] border border-[#B89352]/35 rounded-lg focus:outline-none focus:border-[#8F2D49] min-h-[44px]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="cust-email"
                    className="block text-xs font-semibold text-[#26181A] mb-1.5"
                  >
                    Email Address (Optional)
                  </label>
                  <input
                    id="cust-email"
                    type="email"
                    value={customer.email}
                    onChange={(e) => setCustomer({ ...customer, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FBF8F5] border border-[#B89352]/35 rounded-lg focus:outline-none focus:border-[#8F2D49] min-h-[44px]"
                  />
                  {errors.email && <p className="mt-1 text-xs text-[#8F2D49]">{errors.email}</p>}
                </div>

                <div>
                  <label
                    htmlFor="cust-state"
                    className="block text-xs font-semibold text-[#26181A] mb-1.5"
                  >
                    State <span className="text-[#8F2D49]">*</span>
                  </label>
                  <select
                    id="cust-state"
                    required
                    value={customer.state}
                    onChange={(e) => setCustomer({ ...customer, state: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FBF8F5] border border-[#B89352]/35 rounded-lg focus:outline-none focus:border-[#8F2D49] min-h-[44px]"
                  >
                    <option value="">Select delivery state</option>
                    {NIGERIAN_STATES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                  {errors.state && <p className="mt-1 text-xs text-[#8F2D49]">{errors.state}</p>}
                </div>

                <div>
                  <label
                    htmlFor="cust-city"
                    className="block text-xs font-semibold text-[#26181A] mb-1.5"
                  >
                    City or Town <span className="text-[#8F2D49]">*</span>
                  </label>
                  <input
                    id="cust-city"
                    type="text"
                    required
                    value={customer.city}
                    onChange={(e) => setCustomer({ ...customer, city: e.target.value })}
                    placeholder="e.g. Lekki, Wuse II, GRA"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FBF8F5] border border-[#B89352]/35 rounded-lg focus:outline-none focus:border-[#8F2D49] min-h-[44px]"
                  />
                  {errors.city && <p className="mt-1 text-xs text-[#8F2D49]">{errors.city}</p>}
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="cust-address"
                    className="block text-xs font-semibold text-[#26181A] mb-1.5"
                  >
                    Full Delivery Address <span className="text-[#8F2D49]">*</span>
                  </label>
                  <textarea
                    id="cust-address"
                    required
                    rows={3}
                    value={customer.address}
                    onChange={(e) => setCustomer({ ...customer, address: e.target.value })}
                    placeholder="House number, street name, estate or landmark"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FBF8F5] border border-[#B89352]/35 rounded-lg focus:outline-none focus:border-[#8F2D49]"
                  />
                  {errors.address && (
                    <p className="mt-1 text-xs text-[#8F2D49]">{errors.address}</p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="cust-notes"
                    className="block text-xs font-semibold text-[#26181A] mb-1.5"
                  >
                    Additional Delivery Instructions (Optional)
                  </label>
                  <input
                    id="cust-notes"
                    type="text"
                    value={customer.instructions}
                    onChange={(e) => setCustomer({ ...customer, instructions: e.target.value })}
                    placeholder="Preferred delivery window, cap size preference, or gate notes"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FBF8F5] border border-[#B89352]/35 rounded-lg focus:outline-none focus:border-[#8F2D49] min-h-[44px]"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-white p-6 rounded-2xl border border-[#B89352]/25 space-y-4">
              <h2 className="font-serif text-2xl font-semibold text-[#26181A]">Selected Units</h2>
              <div className="space-y-2.5 text-xs border-y border-[#B89352]/20 py-4">
                {items.map((item) => (
                  <div key={item.cartKey} className="flex justify-between gap-2">
                    <span className="text-[#26181A] font-medium">
                      {item.quantity} × {item.name} ({item.selectedLength}&quot;)
                    </span>
                    <span className="text-[#8C6D3F] shrink-0">{item.selectedColour}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-col gap-2.5">
                <button
                  type="submit"
                  className="w-full py-3.5 px-6 text-sm font-semibold text-white bg-[#8F2D49] hover:bg-[#74223A] rounded-full transition-all active:scale-[0.98] cursor-pointer min-h-[46px]"
                >
                  Review Final Enquiry
                </button>
                <button
                  type="button"
                  onClick={() => setStep('review')}
                  className="w-full py-2.5 text-xs font-semibold text-[#6B5356] hover:text-[#26181A] cursor-pointer"
                >
                  Back to Bag Review
                </button>
              </div>
            </div>
          </form>
        )}

        {/* ================================================================
            STEP 3: CONFIRM & PLACE ORDER ENQUIRY (PRICE-FREE)
        ================================================================ */}
        {step === 'confirm' && (
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-6">
              <div className="bg-white p-6 rounded-2xl border border-[#B89352]/25">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-serif text-2xl font-semibold text-[#26181A]">
                    Customer &amp; Delivery Confirmation
                  </h2>
                  <button
                    type="button"
                    onClick={() => setStep('customer')}
                    className="text-xs font-semibold text-[#8F2D49] hover:underline cursor-pointer"
                  >
                    Edit Details
                  </button>
                </div>
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.14em] text-[#8C6D3F]">
                      Full Name
                    </dt>
                    <dd className="font-medium text-[#26181A]">{customer.fullName}</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.14em] text-[#8C6D3F]">
                      Phone Number
                    </dt>
                    <dd className="font-medium text-[#26181A] tabular-nums">{customer.phone}</dd>
                  </div>
                  {customer.whatsappNumber && (
                    <div>
                      <dt className="text-[11px] uppercase tracking-[0.14em] text-[#8C6D3F]">
                        WhatsApp Number
                      </dt>
                      <dd className="font-medium text-[#26181A] tabular-nums">
                        {customer.whatsappNumber}
                      </dd>
                    </div>
                  )}
                  {customer.email && (
                    <div>
                      <dt className="text-[11px] uppercase tracking-[0.14em] text-[#8C6D3F]">
                        Email
                      </dt>
                      <dd className="font-medium text-[#26181A]">{customer.email}</dd>
                    </div>
                  )}
                  <div className="sm:col-span-2">
                    <dt className="text-[11px] uppercase tracking-[0.14em] text-[#8C6D3F]">
                      Delivery Address
                    </dt>
                    <dd className="font-medium text-[#26181A]">
                      {customer.address}, {customer.city}, {customer.state}
                    </dd>
                  </div>
                  {customer.instructions && (
                    <div className="sm:col-span-2">
                      <dt className="text-[11px] uppercase tracking-[0.14em] text-[#8C6D3F]">
                        Delivery Instructions
                      </dt>
                      <dd className="text-[#4A3538]">{customer.instructions}</dd>
                    </div>
                  )}
                </dl>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-[#B89352]/25">
                <h2 className="font-serif text-2xl font-semibold text-[#26181A] mb-4">
                  Selected Luxury Units
                </h2>
                <div className="divide-y divide-[#26181A]/8">
                  {items.map((item) => (
                    <div key={item.cartKey} className="py-3 flex items-center justify-between gap-4">
                      <div>
                        <p className="font-semibold text-sm text-[#26181A]">{item.name}</p>
                        <p className="text-xs text-[#6B5356]">
                          Length: {item.selectedLength}&quot; · Shade: {item.selectedColour} ·{' '}
                          {item.laceType}
                        </p>
                      </div>
                      <span className="font-semibold text-xs text-[#8C6D3F] tabular-nums shrink-0">
                        Qty: {item.quantity}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-white p-6 rounded-2xl border border-[#B89352]/35 space-y-5">
              <h2 className="font-serif text-2xl font-semibold text-[#26181A]">
                Submit Enquiry
              </h2>

              <div className="space-y-2.5 text-sm border-y border-[#B89352]/20 py-4">
                <div className="flex justify-between">
                  <span className="text-[#6B5356]">Total Units</span>
                  <span className="font-semibold tabular-nums">{totalUnits}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#6B5356]">Destination</span>
                  <span className="font-semibold">{customer.state}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#6B5356]">Quote &amp; Delivery</span>
                  <span className="text-xs font-semibold text-[#8F2D49]">
                    Confirmed on WhatsApp
                  </span>
                </div>
              </div>

              <label className="flex items-start gap-3 cursor-pointer text-xs text-[#4A3538] leading-relaxed">
                <input
                  type="checkbox"
                  checked={confirmedDetails}
                  onChange={(e) => {
                    setConfirmedDetails(e.target.checked);
                    if (e.target.checked) setErrors({});
                  }}
                  className="mt-0.5 w-4 h-4 accent-[#8F2D49] shrink-0"
                />
                <span>
                  I have reviewed and confirmed all selected wig lengths, shades, quantities, and
                  my delivery details.
                </span>
              </label>

              {errors.confirm && (
                <p className="text-xs text-[#8F2D49] font-medium">{errors.confirm}</p>
              )}

              <button
                type="button"
                onClick={handlePlaceOrder}
                className="w-full py-4 px-6 text-sm font-semibold uppercase tracking-[0.14em] text-white bg-[#8F2D49] hover:bg-[#74223A] rounded-full shadow-[0_10px_24px_rgba(143,45,73,0.25)] transition-all active:scale-[0.98] cursor-pointer min-h-[50px]"
              >
                Place Order Enquiry
              </button>

              <p className="text-[11px] text-[#6B5356] leading-relaxed text-center">
                Opens WhatsApp ({STORE_CONFIG.phoneDisplay}) with your complete enquiry prefilled
                to receive your tailored quote and payment options.
              </p>
            </div>
          </div>
        )}

        {/* ================================================================
            STEP 4: ORDER ENQUIRY PREPARED & COPYABLE FALLBACK
        ================================================================ */}
        {step === 'submitted' && (
          <div className="mt-8 bg-white border border-[#B89352]/35 rounded-2xl p-6 sm:p-10 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#B89352]/20">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-7 h-7 text-[#1F7A4C] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-[#8C6D3F] font-semibold">
                    Enquiry Reference: <span className="tabular-nums">{orderReference}</span>
                  </p>
                  <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#26181A]">
                    Ready to Send on WhatsApp
                  </h2>
                </div>
              </div>
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#1F7A4C] hover:bg-[#18633D] rounded-full transition-colors min-h-[44px] whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Open WhatsApp Enquiry</span>
              </a>
            </div>

            <div className="p-4 rounded-xl bg-[#FBF8F5] border border-[#B89352]/30 flex items-start gap-3 text-xs text-[#4A3538] leading-relaxed">
              <ShieldAlert className="w-4 h-4 text-[#B89352] shrink-0 mt-0.5" />
              <p>
                <strong>Important Notice:</strong> Please review and tap <strong>Send</strong>{' '}
                inside WhatsApp to transmit this enquiry to{' '}
                <strong>{STORE_CONFIG.phoneDisplay}</strong>. Our studio concierge will reply with
                your personalised quote, stock confirmation, and payment instructions.
              </p>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-xs uppercase tracking-[0.16em] text-[#8C6D3F] font-semibold">
                  Prepared Enquiry Summary
                </h3>
                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold border border-[#B89352]/40 rounded-lg hover:bg-[#F4ECE6] transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#1F7A4C]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-[#8C6D3F]" />
                      <span>Copy Enquiry Details</span>
                    </>
                  )}
                </button>
              </div>
              <pre className="p-4 rounded-xl bg-[#F4ECE6]/65 border border-[#B89352]/20 text-xs text-[#26181A] whitespace-pre-wrap font-sans leading-relaxed">
                {preparedSummary}
              </pre>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <button
                type="button"
                onClick={onBackToShop}
                className="px-6 py-2.5 text-xs font-semibold text-[#26181A] border border-[#B89352]/40 rounded-full hover:bg-[#F4ECE6] transition-colors cursor-pointer min-h-[42px]"
              >
                Return to Boutique Shop
              </button>
              <a
                href={STORE_CONFIG.phoneHref}
                className="text-xs font-semibold text-[#8F2D49] hover:underline tabular-nums"
              >
                Need help? Call {STORE_CONFIG.phoneDisplay}
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
