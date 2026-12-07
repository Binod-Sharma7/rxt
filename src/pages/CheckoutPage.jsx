
/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useToast } from '../components/ToastProvider';
import {
  createOrder,
  getProducts,
  uploadOrderPaymentScreenshot
} from '../services/api';
import {
  formatCurrency,
  getFinalPrice,
  getDiscountAmount
} from '../services/pricing';
import PageHeader from '../components/PageHeader';
import StateCard from '../components/StateCard';

const CheckoutPage = () => {
  const { user } = useAuth();
  const { cartItems, clearCart } = useCart();
  const navigate = useNavigate();

  const [paymentMethod, setPaymentMethod] = useState('eSewa');
  const [customerName, setCustomerName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [address, setAddress] = useState(user?.address || '');
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [paymentScreenshot, setPaymentScreenshot] = useState(null);
  const [paymentConfirmation, setPaymentConfirmation] = useState(false);
  const [catalog, setCatalog] = useState([]);

  const { addToast } = useToast();

 
  const qrImage = 'https://res.cloudinary.com/jwoloh7i/image/upload/v1792059167/binodqr.jpg';

  useEffect(() => {
    getProducts()
      .then((response) => setCatalog(response.data || []))
      .catch(() => setCatalog([]));
  }, []);

  useEffect(() => {
    if (user) {
      setCustomerName(user.name || '');
      setEmail(user.email || '');
      setPhone(user.phone || '');
      setAddress(user.address || '');
    }
  }, [user]);

  useEffect(() => {
    const nextErrors = {};
    const phoneDigits = phone.replace(/\D/g, '');
    const normalizedPhone = phoneDigits.startsWith('977')
      ? phoneDigits.slice(3)
      : phoneDigits;

    if (!customerName.trim()) {
      nextErrors.customerName = 'Full name is required';
    } else if (customerName.trim().length < 3) {
      nextErrors.customerName = 'Full name must be at least 3 characters';
    } else if (customerName.trim().length > 100) {
      nextErrors.customerName = 'Full name must be at most 100 characters';
    }

    if (!phoneDigits || !/^9\d{9}$/.test(normalizedPhone)) {
      nextErrors.phone = 'Enter a valid Nepal phone number';
    }

    if (!address.trim()) {
      nextErrors.address = 'Address is required';
    } else if (address.trim().length > 200) {
      nextErrors.address = 'Address is too long';
    }

    setErrors(nextErrors);
  }, [customerName, phone, address]);

  const resolvedCartItems = useMemo(
    () =>
      cartItems.map((item) => {
        const latestProduct = catalog.find(
          (product) => product.id === item.id
        );

        return latestProduct
          ? { ...item, ...latestProduct, quantity: item.quantity }
          : item;
      }),
    [cartItems, catalog]
  );

  const originalSubtotal = useMemo(
    () =>
      resolvedCartItems.reduce(
        (sum, item) =>
          sum +
          Number(item.price || 0) * Number(item.quantity || 0),
        0
      ),
    [resolvedCartItems]
  );

  const subtotal = useMemo(
    () =>
      resolvedCartItems.reduce(
        (sum, item) =>
          sum +
          getFinalPrice(item.price, item.discount) * item.quantity,
        0
      ),
    [resolvedCartItems]
  );

  const discountAmount = useMemo(
    () =>
      resolvedCartItems.reduce(
        (sum, item) =>
          sum +
          getDiscountAmount(item.price, item.discount) * item.quantity,
        0
      ),
    [resolvedCartItems]
  );

  const total = subtotal;

  const validateFields = () => {
    const nextErrors = {};
    const phoneDigits = phone.replace(/\D/g, '');
    const normalizedPhone = phoneDigits.startsWith('977')
      ? phoneDigits.slice(3)
      : phoneDigits;

    if (!customerName.trim()) {
      nextErrors.customerName = 'Full name is required';
    } else if (customerName.trim().length < 3) {
      nextErrors.customerName = 'Full name must be at least 3 characters';
    } else if (customerName.trim().length > 100) {
      nextErrors.customerName = 'Full name must be at most 100 characters';
    }

    if (!phoneDigits || !/^9\d{9}$/.test(normalizedPhone)) {
      nextErrors.phone = 'Enter a valid Nepal phone number';
    }

    if (!address.trim()) {
      nextErrors.address = 'Address is required';
    } else if (address.trim().length > 200) {
      nextErrors.address = 'Address is too long';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!user) {
      navigate('/login');
      return;
    }

    if (!validateFields()) {
      addToast(
        'Please complete the required shipping details.',
        'error'
      );
      return;
    }

    if (paymentMethod === 'FonePay') {
      addToast('This payment method is coming soon.', 'error');
      return;
    }

    if (paymentMethod === 'Bank Transfer') {
      addToast('Bank Transfer will be available soon.', 'error');
      return;
    }

    if (paymentMethod === 'eSewa' && !paymentConfirmation) {
      addToast(
        'Please confirm you have paid through eSewa before checkout.',
        'error'
      );
      return;
    }

    if (paymentMethod === 'eSewa' && !paymentScreenshot) {
      addToast('Please upload your payment screenshot.', 'error');
      return;
    }

    setLoading(true);

    try {
      const orderResponse = await createOrder(
        {
          items: resolvedCartItems,
          subtotal: originalSubtotal,
          discount: originalSubtotal
            ? Math.round((discountAmount / originalSubtotal) * 100 || 0)
            : 0,
          discountAmount,
          total,
          paymentMethod,
          paymentStatus:
            paymentMethod === 'Cash On Delivery'
              ? 'Cash On Delivery Pending'
              : 'Pending',
          amountPaid: 0,
          remainingAmount: total,
          customerName,
          email,
          phone,
          address,
          notes,
          estimatedDelivery: '3-5 business days'
        },
        localStorage.getItem('reforgedx-token')
      );

      if (paymentMethod === 'eSewa' && paymentScreenshot) {
        const screenshotForm = new FormData();

        screenshotForm.append(
          'paymentScreenshot',
          paymentScreenshot
        );

        await uploadOrderPaymentScreenshot(
          orderResponse.data.id,
          screenshotForm,
          localStorage.getItem('reforgedx-token')
        );
      }

      clearCart();
      window.dispatchEvent(new Event('orders:updated'));
      addToast('Order placed successfully', 'success');
      navigate('/dashboard');
    } catch (error) {
      addToast(error.message || 'Could not place order', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <PageHeader eyebrow="Order details" title="Checkout" description="Confirm your delivery information and payment method to place your order." />
      <div className="rounded-3xl border border-stone-200 bg-white p-4 shadow-sm sm:p-8">
        <div className="mb-7 flex items-center justify-between gap-4 border-b border-stone-200 pb-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-700">Complete your order</p>
            <h2 className="mt-1 text-xl font-semibold text-stone-900">Delivery & payment</h2>
          </div>
          <span className="hidden rounded-full bg-stone-100 px-3 py-1.5 text-xs font-medium text-stone-600 sm:inline">Secure checkout</span>
        </div>

      {resolvedCartItems.length === 0 ? (
        <StateCard
          title="Your cart is empty"
          description="Add a product to your cart before checking out."
          action={<Link to="/products" className="brand-btn brand-btn-primary">Browse products</Link>}
        />
      ) : (
        <form
          onSubmit={handleSubmit}
          noValidate
          className="mt-8 space-y-6"
        >
          <div className="grid gap-4 md:grid-cols-2">
            <label className="space-y-2">
              <span className="text-sm font-medium text-stone-700">
                Full name
              </span>
              <input
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                minLength={3}
                maxLength={100}
                className={`w-full rounded-3xl border px-4 py-3 outline-none ${
                  errors.customerName
                    ? 'border-rose-400 bg-rose-50'
                    : 'border-stone-200 bg-stone-50'
                }`}
              />
              {errors.customerName && (
                <p className="text-sm text-rose-600">
                  {errors.customerName}
                </p>
              )}
            </label>

            <label className="space-y-2">
              <span className="text-sm font-medium text-stone-700">
                Email <span className="font-normal text-stone-500">(optional)</span>
              </span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-3xl border border-stone-200 bg-stone-50 px-4 py-3 outline-none"
              />
            </label>

            <label className="space-y-2">
              <span className="text-sm font-medium text-stone-700">
                Phone number
              </span>
              <input
                inputMode="numeric"
                value={phone}
                onChange={(e) =>
                  setPhone(e.target.value.replace(/\D/g, ''))
                }
                className={`w-full rounded-3xl border px-4 py-3 outline-none ${
                  errors.phone
                    ? 'border-rose-400 bg-rose-50'
                    : 'border-stone-200 bg-stone-50'
                }`}
              />
              {errors.phone && (
                <p className="text-sm text-rose-600">
                  {errors.phone}
                </p>
              )}
            </label>

            <label className="space-y-2 md:col-span-2">
              <span className="text-sm font-medium text-stone-700">
                Address
              </span>
              <input
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                maxLength={200}
                className={`w-full rounded-3xl border px-4 py-3 outline-none ${
                  errors.address
                    ? 'border-rose-400 bg-rose-50'
                    : 'border-stone-200 bg-stone-50'
                }`}
              />
              {errors.address && (
                <p className="text-sm text-rose-600">
                  {errors.address}
                </p>
              )}
            </label>

            <label className="space-y-2">
              <span className="text-sm font-medium text-stone-700">
                Order notes <span className="font-normal text-stone-500">(optional)</span>
              </span>
              <input
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full rounded-3xl border border-stone-200 bg-stone-50 px-4 py-3 outline-none"
              />
            </label>
          </div>

          <div className="space-y-3 rounded-[1.75rem] border border-stone-200 bg-stone-50 p-6">
            <p className="text-sm font-medium text-stone-700">
              Payment method
            </p>

            {['eSewa', 'FonePay', 'Bank Transfer', 'Cash On Delivery'].map(
              (method) => (
                <label
                  key={method}
                  className="flex items-center gap-3 rounded-3xl border border-stone-200 bg-white px-4 py-3"
                >
                  <input
                    type="radio"
                    name="payment"
                    value={method}
                    checked={paymentMethod === method}
                    onChange={() => setPaymentMethod(method)}
                    disabled={
                      method === 'FonePay' ||
                      method === 'Bank Transfer'
                    }
                  />

                  <span className="text-sm text-stone-700">
                    {method}
                  </span>

                  {method === 'FonePay' && (
                    <span className="rounded-full bg-amber-100 px-2 py-1 text-xs text-amber-700">
                      Coming soon
                    </span>
                  )}

                  {method === 'Bank Transfer' && (
                    <span className="rounded-full bg-amber-100 px-2 py-1 text-xs text-amber-700">
                      Coming soon
                    </span>
                  )}
                </label>
              )
            )}

            {paymentMethod === 'eSewa' && (
              <div className="rounded-3xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
                <p className="font-semibold">
                  Please scan the QR code using your eSewa App.
                </p>

                <p className="mt-2">
                  IMPORTANT: While making payment, write your FULL NAME
                  in the payment remarks/description. This helps us
                  verify your payment quickly.
                </p>

                <p className="mt-2">
                  After making the payment, click "I Have Paid" and upload your payment
                  screenshot. Admin will verify the payment before
                  confirming your order.
                </p>

                {qrImage &&
                qrImage !== 'esewaqr' ? (
                  <img
                    src={qrImage}
                    alt="eSewa QR code"
                    className="mt-4 h-48 w-48 rounded-2xl border border-emerald-200 bg-white object-contain"
                  />
                ) : (
                  <div className="mt-4 rounded-2xl border border-dashed border-emerald-300 bg-white p-6 text-center text-emerald-700">
                    eSewa QR URL has not been configured yet.
                  </div>
                )}

                <div className="mt-5 space-y-4">
                  <button
                    type="button"
                    disabled={!paymentScreenshot}
                    onClick={() => setPaymentConfirmation(true)}
                    className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
                      paymentConfirmation
                        ? 'bg-emerald-700 text-white'
                        : paymentScreenshot
                          ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                          : 'bg-stone-200 text-stone-500'
                    }`}
                  >
                    {paymentConfirmation
                      ? 'Payment status pending'
                      : 'I Have Paid'}
                  </button>

                  <div className="rounded-2xl border border-emerald-200 bg-white p-4">
                    <p className="mb-3 text-sm font-semibold text-stone-800">
                      Upload Payment Screenshot
                    </p>

                    <div className="flex flex-wrap items-center gap-3">
                      <label
                        htmlFor="payment-screenshot"
                        className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-stone-900 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-emerald-700 hover:shadow-md active:scale-95"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-5 w-5"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M4 16.5V19a2 2 0 002 2h12a2 2 0 002-2v-2.5M16 8l-4-4m0 0L8 8m4-4v12"
                          />
                        </svg>
                        Choose File
                      </label>

                      <input
                        id="payment-screenshot"
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        className="sr-only"
                        onChange={(event) => {
                          const file = event.target.files?.[0] || null;

                          if (file && file.size > 5 * 1024 * 1024) {
                            addToast(
                              'Payment screenshot must be less than 5MB',
                              'error'
                            );
                            event.target.value = '';
                            setPaymentScreenshot(null);
                            return;
                          }

                          setPaymentScreenshot(file);
                        }}
                      />

                      {paymentScreenshot ? (
                        <div className="flex min-w-0 items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2">
                          <svg
                            className="h-5 w-5 shrink-0 text-emerald-600"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2.5}
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M5 13l4 4L19 7"
                            />
                          </svg>
                          <span className="max-w-[180px] truncate text-xs font-medium text-emerald-800">
                            {paymentScreenshot.name}
                          </span>
                        </div>
                      ) : (
                        <div className="flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2">
                          <svg
                            className="h-5 w-5 shrink-0 text-rose-600"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2.5}
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M6 6l12 12M18 6L6 18"
                            />
                          </svg>
                          <span className="text-xs font-medium text-rose-600">
                            No file chosen
                          </span>
                        </div>
                      )}
                    </div>

                    <p className="mt-3 text-xs text-stone-500">
                      Accepted formats: JPG, PNG, WEBP · Maximum size: 5MB
                    </p>
                  </div>
                </div>
              </div>
            )}

            {paymentMethod === 'FonePay' && (
              <p className="rounded-3xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-700">
                This payment method is coming soon.
              </p>
            )}

            {paymentMethod === 'Bank Transfer' && (
              <p className="rounded-3xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-700">
                Bank Transfer will be available soon.
              </p>
            )}
          </div>

          <div className="rounded-[1.75rem] border border-stone-200 bg-stone-50 p-6">
            <p className="text-sm uppercase tracking-[0.25em] text-stone-500">
              Order summary
            </p>

            <p className="mt-3 text-sm text-stone-600">
              Original total: {formatCurrency(originalSubtotal)}
            </p>

            <p className="mt-2 text-sm text-stone-600">
              Discount: {formatCurrency(discountAmount)}
            </p>

            <p className="mt-2 text-2xl font-semibold text-stone-900">
              Final payable: {formatCurrency(total)}
            </p>

            <p className="mt-2 text-sm text-stone-600">
              {resolvedCartItems.length} items in cart
            </p>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="inline-flex min-h-11 w-full justify-center rounded-full bg-stone-900 px-6 py-3 text-sm font-semibold text-white sm:w-auto"
          >
            {loading ? 'Placing order...' : 'Place order'}
          </button>
        </form>
      )}
      </div>
    </div>
  );
};

export default CheckoutPage;
