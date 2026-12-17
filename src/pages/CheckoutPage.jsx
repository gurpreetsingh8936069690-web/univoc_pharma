import { useState } from "react";
import { Link } from "react-router-dom";
import {
  AlertCircle,
  CheckCircle2,
  CreditCard,
  Info,
  MapPin,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Truck,
  Wallet,
} from "lucide-react";
import { useStore } from "../context/StoreContext";
import { formatCurrency } from "../data/products";

const PAYMENT_OPTIONS = [
  {
    id: "UPI",
    label: "UPI",
    desc: "Pay using any UPI app or QR code",
    icon: Smartphone,
  },
  {
    id: "Credit / Debit Card",
    label: "Credit / Debit Card",
    desc: "Visa, MasterCard, RuPay & more",
    icon: CreditCard,
  },
  {
    id: "Cash on Delivery",
    label: "Cash on Delivery",
    desc: "Pay in cash when your order arrives",
    icon: Wallet,
  },
];

const inputClass =
  "mt-1.5 w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#172B4D] placeholder:text-[#94A3B8] focus:border-[#087CC5] focus:outline-none";
const labelClass =
  "block text-[11px] font-semibold uppercase tracking-wide text-[#64748B]";
const addressLabelOptions = ["Home", "Office", "Other"];

const emptyAddressForm = {
  label: "Home",
  recipientName: "",
  phone: "",
  line1: "",
  line2: "",
  city: "",
  state: "",
  pincode: "",
};

export function CheckoutPage() {
  const { addresses, savedContact } = useStore();

  return (
    <CheckoutFormInner
      addresses={addresses}
      savedContact={savedContact}
    />
  );
}

function CheckoutFormInner({ addresses, savedContact }) {
  const {
    cartItems,
    subtotalMrp,
    productDiscount,
    shippingCharge,
    finalTotal,
    placeDemoOrder,
    addAddress,
    saveContact,
  } = useStore();

  const ownerId = "guest";
  const myAddresses = addresses;

  const storedContact = savedContact
    ? {
        fullName: savedContact.fullName ?? "",
        email: savedContact.email ?? "",
        phone: savedContact.phone ?? "",
      }
    : null;
  const hasStoredContact = Boolean(
    storedContact?.fullName && storedContact?.email && storedContact?.phone
  );
  const initialContact = hasStoredContact
    ? storedContact
    : { fullName: "", email: "", phone: "" };

  const [contact, setContact] = useState(initialContact);
  const [editingContact, setEditingContact] = useState(!hasStoredContact);
  const [saveContactDetails, setSaveContactDetails] = useState(true);

  const initialAddressId =
    (myAddresses.find((a) => a.isDefault) ?? myAddresses[0])?.id ?? null;

  const [selectedAddressId, setSelectedAddressId] = useState(initialAddressId);
  const [manualAddress, setManualAddress] = useState(null);
  const [showAddressForm, setShowAddressForm] =
    useState(myAddresses.length === 0);
  const [addressBeforeNew, setAddressBeforeNew] = useState(null);
  const [addressForm, setAddressForm] = useState(() => ({
    ...emptyAddressForm,
    recipientName: initialContact.fullName,
    phone: initialContact.phone,
  }));
  const [saveAddressToBook, setSaveAddressToBook] = useState(true);
  const [addressFormError, setAddressFormError] = useState("");

  const [paymentMethod, setPaymentMethod] = useState(PAYMENT_OPTIONS[0].id);
  const [error, setError] = useState("");
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  const addressBook = manualAddress
    ? [manualAddress, ...myAddresses]
    : myAddresses;
  const selectedAddress =
    addressBook.find((a) => a.id === selectedAddressId) ?? null;

  const updateContactField = (field, value) => {
    setContact((prev) => ({ ...prev, [field]: value }));
  };

  const updateAddressField = (field, value) => {
    setAddressForm((prev) => ({ ...prev, [field]: value }));
  };

  const openNewAddressForm = () => {
    setAddressBeforeNew(selectedAddressId);
    setSelectedAddressId(null);
    setAddressForm({
      ...emptyAddressForm,
      recipientName: contact.fullName || "",
      phone: contact.phone || "",
    });
    setAddressFormError("");
    setShowAddressForm(true);
  };

  const cancelNewAddressForm = () => {
    setShowAddressForm(false);
    setAddressFormError("");
    if (!selectedAddressId && addressBeforeNew && myAddresses.some((a) => a.id === addressBeforeNew)) {
      setSelectedAddressId(addressBeforeNew);
    }
  };

  const handleSaveAddress = () => {
    if (addressForm.recipientName.trim().length < 2) {
      setAddressFormError("Please enter the recipient's full name.");
      return;
    }
    if (!/^\d{10}$/.test(addressForm.phone.trim())) {
      setAddressFormError("Please enter a valid 10-digit mobile number.");
      return;
    }
    if (
      !addressForm.line1.trim() ||
      !addressForm.city.trim() ||
      !addressForm.state.trim()
    ) {
      setAddressFormError(
        "Please complete the street address, city, and state."
      );
      return;
    }
    if (!/^\d{6}$/.test(addressForm.pincode.trim())) {
      setAddressFormError("Please enter a valid 6-digit PIN code.");
      return;
    }

    const baseAddress = {
      label: addressForm.label.trim() || "Other",
      recipientName: addressForm.recipientName.trim(),
      phone: addressForm.phone.trim(),
      line1: addressForm.line1.trim(),
      line2: addressForm.line2.trim(),
      city: addressForm.city.trim(),
      state: addressForm.state.trim(),
      pincode: addressForm.pincode.trim(),
      ownerId,
    };

    if (saveAddressToBook) {
      const created = addAddress({
        ...baseAddress,
        isDefault: myAddresses.length === 0,
      });
      setManualAddress(null);
      setSelectedAddressId(created.id);
    } else {
      const tempAddress = {
        ...baseAddress,
        id: `addr-temp-${Date.now()}`,
        isDefault: false,
      };
      setManualAddress(tempAddress);
      setSelectedAddressId(tempAddress.id);
    }

    setAddressFormError("");
    setShowAddressForm(false);
  };

  const handlePlaceOrder = (e) => {
    if (e?.preventDefault) e.preventDefault();
    setError("");

    if (contact.fullName.trim().length < 2) {
      setError("Please enter your full name in contact details.");
      setEditingContact(true);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.email.trim())) {
      setError("Please enter a valid email address in contact details.");
      setEditingContact(true);
      return;
    }
    if (!/^\d{10}$/.test(contact.phone.trim())) {
      setError("Please enter a valid 10-digit mobile number in contact details.");
      setEditingContact(true);
      return;
    }
    if (!selectedAddress) {
      setError("Please select a delivery address or add a new one.");
      return;
    }

    if (saveContactDetails) {
      saveContact({
        fullName: contact.fullName,
        email: contact.email,
        phone: contact.phone,
      });
    }

    const addressLine = `${selectedAddress.line1}${
      selectedAddress.line2 ? `, ${selectedAddress.line2}` : ""
    }, ${selectedAddress.city}, ${selectedAddress.state} - ${
      selectedAddress.pincode
    }`;

    const order = placeDemoOrder({
      recipientName: selectedAddress.recipientName,
      email: contact.email.trim(),
      phone: selectedAddress.phone,
      shippingAddress: addressLine,
      paymentMethod,
    });
    setConfirmedOrder(order);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (confirmedOrder) {
    return (
      <div className="bg-[#F5F8FC] min-h-[80vh] py-12">
        <div className="mx-auto max-w-2xl px-4 sm:px-6">
          <div className="rounded-2xl border border-[#DCE8F4] bg-white p-6 sm:p-10 shadow-sm text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
              <CheckCircle2 className="h-9 w-9" />
            </div>

            <span className="mt-4 inline-block rounded-full bg-[#EAF3FA] px-3 py-1 text-xs font-semibold text-[#123F91]">
              ORDER CONFIRMED
            </span>
            <h1 className="mt-3 text-2xl font-bold text-[#172B4D] sm:text-3xl">
              Order Placed Successfully
            </h1>
            <p className="mt-2 text-sm text-[#64748B]">
              Order Reference:{" "}
              <strong className="text-[#172B4D]">{confirmedOrder.id}</strong> ·{" "}
              {confirmedOrder.date}
            </p>

            <div className="mt-5 rounded-xl border border-[#CFE3F4] bg-[#EAF3FA]/70 p-4 text-left text-xs sm:text-sm text-[#172B4D]">
              <strong>Note:</strong> This is a preview order. No real payment
              was charged and no physical shipment will be dispatched.
            </div>

            <div className="mt-6 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 text-left space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-[#64748B]">Payment Selection</span>
                <span className="font-semibold text-[#172B4D]">
                  {confirmedOrder.paymentMethod}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#64748B]">Total Payable</span>
                <span className="font-bold text-[#123F91]">
                  {formatCurrency(confirmedOrder.total)}
                </span>
              </div>
              <div className="border-t border-[#E2E8F0] pt-3">
                <p className="text-xs font-semibold uppercase tracking-wide text-[#64748B]">
                  Delivery Destination
                </p>
                <p className="mt-1 text-xs sm:text-sm text-[#172B4D]">
                  {confirmedOrder.shippingAddress}
                </p>
              </div>
            </div>

            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                to={`/track-order?orderId=${encodeURIComponent(
                  confirmedOrder.id
                )}`}
                className="rounded-lg bg-[#123F91] px-6 py-3 text-sm font-semibold text-white hover:bg-[#087CC5] transition-colors"
              >
                Track Order
              </Link>
              <Link
                to="/shop"
                className="rounded-lg border border-[#CBD5E1] bg-white px-6 py-3 text-sm font-semibold text-[#172B4D] hover:bg-[#EAF3FA] transition-colors"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="bg-[#F5F8FC] min-h-[75vh] py-16">
        <div className="mx-auto max-w-md px-4 text-center">
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-8">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#EAF3FA] text-[#123F91]">
              <ShoppingBag className="h-6 w-6" />
            </div>
            <h1 className="mt-4 text-xl font-bold text-[#172B4D]">
              Your Cart is Empty
            </h1>
            <p className="mt-2 text-sm text-[#64748B]">
              Add products to your cart before proceeding to checkout.
            </p>
            <Link
              to="/shop"
              className="mt-6 inline-block rounded-lg bg-[#123F91] px-6 py-3 text-sm font-semibold text-white hover:bg-[#087CC5]"
            >
              Browse Products
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#F5F8FC] min-h-[80vh] py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#087CC5]">
              Secure Checkout
            </p>
            <h1 className="mt-1 text-2xl font-bold text-[#172B4D] sm:text-3xl">
              Checkout
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <span className="text-xs text-[#64748B]">
              No login needed — use your saved details or add a new address.
            </span>
            <Link
              to="/cart"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#64748B] hover:text-[#123F91]"
            >
              Back to Cart
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Steps Column */}
          <div className="lg:col-span-8 space-y-5">
            {error && (
              <div
                role="alert"
                className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
              >
                <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            {/* STEP 1: Contact Details */}
            <section className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white">
              <div className="flex items-center gap-3 border-b border-[#EEF3F9] px-5 py-4 sm:px-6">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#123F91] text-xs font-bold text-white">
                  1
                </span>
                <h2 className="text-sm font-bold uppercase tracking-[0.14em] text-[#172B4D]">
                  Contact Details
                </h2>
              </div>

              <div className="p-5 sm:p-6">
                {!editingContact && contact.fullName ? (
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="text-sm font-semibold text-[#172B4D]">
                          {contact.fullName}
                        </p>
                        <span className="rounded-full bg-[#EAF3FA] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-[#123F91]">
                          Saved
                        </span>
                      </div>
                      <p className="mt-1.5 text-sm text-[#475569]">
                        {contact.phone}
                      </p>
                      <p className="text-sm text-[#475569]">{contact.email}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setEditingContact(true)}
                      className="self-start rounded-lg border border-[#CFE3F4] bg-white px-4 py-2 text-xs font-semibold text-[#123F91] transition-colors hover:bg-[#EAF3FA] cursor-pointer"
                    >
                      Change
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div className="sm:col-span-2">
                        <label htmlFor="co-name" className={labelClass}>
                          Full Name *
                        </label>
                        <input
                          id="co-name"
                          type="text"
                          value={contact.fullName}
                          onChange={(e) =>
                            updateContactField("fullName", e.target.value)
                          }
                          placeholder="Enter your full name"
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label htmlFor="co-phone" className={labelClass}>
                          Mobile Number (10 digits) *
                        </label>
                        <input
                          id="co-phone"
                          type="tel"
                          value={contact.phone}
                          onChange={(e) =>
                            updateContactField("phone", e.target.value)
                          }
                          placeholder="10-digit mobile number"
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label htmlFor="co-email" className={labelClass}>
                          Email Address *
                        </label>
                        <input
                          id="co-email"
                          type="email"
                          value={contact.email}
                          onChange={(e) =>
                            updateContactField("email", e.target.value)
                          }
                          placeholder="name@example.com"
                          className={inputClass}
                        />
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <label className="inline-flex items-center gap-2 text-xs text-[#475569] cursor-pointer">
                        <input
                          type="checkbox"
                          checked={saveContactDetails}
                          onChange={(e) =>
                            setSaveContactDetails(e.target.checked)
                          }
                          className="h-4 w-4 rounded border-[#CBD5E1] accent-[#123F91]"
                        />
                        Save this contact for future orders
                      </label>
                      {hasStoredContact && (
                        <button
                          type="button"
                          onClick={() => {
                            setContact(initialContact);
                            setEditingContact(false);
                          }}
                          className="text-xs font-semibold text-[#123F91] hover:text-[#087CC5] cursor-pointer"
                        >
                          Use saved contact
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </section>

            {/* STEP 2: Delivery Address */}
            <section className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white">
              <div className="flex items-center justify-between gap-3 border-b border-[#EEF3F9] px-5 py-4 sm:px-6">
                <div className="flex items-center gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#123F91] text-xs font-bold text-white">
                    2
                  </span>
                  <h2 className="text-sm font-bold uppercase tracking-[0.14em] text-[#172B4D]">
                    Delivery Address
                  </h2>
                </div>
                {myAddresses.length > 0 && (
                  <span className="hidden text-xs text-[#64748B] sm:inline">
                    {myAddresses.length}{" "}
                    {myAddresses.length === 1 ? "address" : "addresses"} saved
                  </span>
                )}
              </div>

              <div className="space-y-3 p-5 sm:p-6">
                {addressBook.map((addr) => {
                  const selected = selectedAddressId === addr.id;
                  return (
                    <label
                      key={addr.id}
                      className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition-all ${
                        selected
                          ? "border-[#123F91] bg-[#EAF3FA]/55 shadow-[0_8px_24px_-16px_rgba(18,63,145,0.55)]"
                          : "border-[#E2E8F0] bg-white hover:border-[#BAE0F7]"
                      }`}
                    >
                      <input
                        type="radio"
                        name="deliveryAddress"
                        checked={selected}
                        onChange={() => {
                          setSelectedAddressId(addr.id);
                          setShowAddressForm(false);
                        }}
                        className="mt-1 accent-[#123F91]"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`rounded px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ${
                              selected
                                ? "bg-[#123F91] text-white"
                                : "bg-[#EAF3FA] text-[#123F91]"
                            }`}
                          >
                            {addr.label || "Other"}
                          </span>
                          <span className="text-sm font-semibold text-[#172B4D]">
                            {addr.recipientName}
                          </span>
                          {addr.isDefault && (
                            <span className="rounded-full border border-[#CFE3F4] px-2 py-0.5 text-[10px] font-semibold text-[#087CC5]">
                              Default
                            </span>
                          )}
                        </div>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                          {addr.line1}
                          {addr.line2 ? `, ${addr.line2}` : ""}, {addr.city},{" "}
                          {addr.state} - {addr.pincode}
                        </p>
                        <p className="mt-1 text-xs text-[#64748B]">
                          Mobile:{" "}
                          <span className="font-medium text-[#172B4D]">
                            {addr.phone}
                          </span>
                        </p>
                      </div>
                    </label>
                  );
                })}

                {!showAddressForm && (
                  <button
                    type="button"
                    onClick={openNewAddressForm}
                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-[#BAE0F7] bg-[#F8FBFE] px-4 py-3.5 text-sm font-semibold text-[#123F91] transition-colors hover:border-[#087CC5] hover:bg-[#EAF3FA] cursor-pointer"
                  >
                    <Plus className="h-4 w-4" />
                    Add New Address
                  </button>
                )}

                {showAddressForm && (
                  <div className="rounded-xl border border-[#CFE3F4] bg-[#F8FBFE] p-4 sm:p-5">
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-[#087CC5]" />
                      <h3 className="text-sm font-bold text-[#172B4D]">
                        Add a New Address
                      </h3>
                    </div>

                    {addressFormError && (
                      <p
                        role="alert"
                        className="mt-3 flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700"
                      >
                        <AlertCircle className="h-4 w-4 shrink-0" />
                        {addressFormError}
                      </p>
                    )}

                    <div className="mt-4 space-y-4">
                      <div>
                        <span className={labelClass}>Address Type</span>
                        <div className="mt-1.5 flex flex-wrap gap-2">
                          {addressLabelOptions.map((option) => {
                            const active = addressForm.label === option;
                            return (
                              <button
                                key={option}
                                type="button"
                                onClick={() =>
                                  updateAddressField("label", option)
                                }
                                className={`rounded-lg border px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                                  active
                                    ? "border-[#123F91] bg-[#123F91] text-white"
                                    : "border-[#CBD5E1] bg-white text-[#172B4D] hover:border-[#087CC5] hover:bg-[#EAF3FA]"
                                }`}
                              >
                                {option}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label htmlFor="addr-name" className={labelClass}>
                            Full Name *
                          </label>
                          <input
                            id="addr-name"
                            type="text"
                            value={addressForm.recipientName}
                            onChange={(e) =>
                              updateAddressField(
                                "recipientName",
                                e.target.value
                              )
                            }
                            placeholder="Name of person receiving"
                            className={inputClass}
                          />
                        </div>
                        <div>
                          <label htmlFor="addr-phone" className={labelClass}>
                            Mobile Number (10 digits) *
                          </label>
                          <input
                            id="addr-phone"
                            type="tel"
                            value={addressForm.phone}
                            onChange={(e) =>
                              updateAddressField("phone", e.target.value)
                            }
                            placeholder="10-digit mobile number"
                            className={inputClass}
                          />
                        </div>
                      </div>

                      <div>
                        <label htmlFor="addr-line1" className={labelClass}>
                          Flat / House No., Building, Street *
                        </label>
                        <input
                          id="addr-line1"
                          type="text"
                          value={addressForm.line1}
                          onChange={(e) =>
                            updateAddressField("line1", e.target.value)
                          }
                          placeholder="Flat / House No., Building, Street"
                          className={inputClass}
                        />
                      </div>

                      <div>
                        <label htmlFor="addr-line2" className={labelClass}>
                          Locality / Area (optional)
                        </label>
                        <input
                          id="addr-line2"
                          type="text"
                          value={addressForm.line2}
                          onChange={(e) =>
                            updateAddressField("line2", e.target.value)
                          }
                          placeholder="Locality, landmark or area"
                          className={inputClass}
                        />
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                        <div>
                          <label htmlFor="addr-city" className={labelClass}>
                            City *
                          </label>
                          <input
                            id="addr-city"
                            type="text"
                            value={addressForm.city}
                            onChange={(e) =>
                              updateAddressField("city", e.target.value)
                            }
                            placeholder="City"
                            className={inputClass}
                          />
                        </div>
                        <div>
                          <label htmlFor="addr-state" className={labelClass}>
                            State *
                          </label>
                          <input
                            id="addr-state"
                            type="text"
                            value={addressForm.state}
                            onChange={(e) =>
                              updateAddressField("state", e.target.value)
                            }
                            placeholder="State"
                            className={inputClass}
                          />
                        </div>
                        <div>
                          <label htmlFor="addr-pin" className={labelClass}>
                            PIN Code *
                          </label>
                          <input
                            id="addr-pin"
                            type="text"
                            inputMode="numeric"
                            value={addressForm.pincode}
                            onChange={(e) =>
                              updateAddressField("pincode", e.target.value)
                            }
                            placeholder="6-digit PIN"
                            className={inputClass}
                          />
                        </div>
                      </div>

                      <label className="inline-flex items-center gap-2 text-xs text-[#475569] cursor-pointer">
                        <input
                          type="checkbox"
                          checked={saveAddressToBook}
                          onChange={(e) =>
                            setSaveAddressToBook(e.target.checked)
                          }
                          className="h-4 w-4 rounded border-[#CBD5E1] accent-[#123F91]"
                        />
                        Save this address for future orders
                      </label>

                      <div className="flex flex-wrap items-center gap-2.5 pt-1">
                        <button
                          type="button"
                          onClick={handleSaveAddress}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-[#123F91] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#087CC5] cursor-pointer"
                        >
                          Save &amp; Deliver Here
                        </button>
                        {(myAddresses.length > 0 || addressBeforeNew) && (
                          <button
                            type="button"
                            onClick={cancelNewAddressForm}
                            className="rounded-lg border border-[#CBD5E1] bg-white px-5 py-2.5 text-sm font-semibold text-[#64748B] transition-colors hover:bg-[#EAF3FA] cursor-pointer"
                          >
                            Cancel
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </section>

            {/* STEP 3: Payment Options */}
            <section className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white">
              <div className="flex items-center gap-3 border-b border-[#EEF3F9] px-5 py-4 sm:px-6">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#123F91] text-xs font-bold text-white">
                  3
                </span>
                <h2 className="text-sm font-bold uppercase tracking-[0.14em] text-[#172B4D]">
                  Payment Options
                </h2>
              </div>

              <div className="space-y-3 p-5 sm:p-6">
                <div className="flex items-start gap-2.5 rounded-xl border border-[#CFE3F4] bg-[#EAF3FA]/65 p-3.5 text-xs text-[#172B4D]">
                  <Info className="h-4 w-4 text-[#123F91] shrink-0 mt-0.5" />
                  <span>
                    Preview checkout — no real payment gateway is connected and
                    no money will be charged.
                  </span>
                </div>

                <div className="space-y-2.5">
                  {PAYMENT_OPTIONS.map((option) => {
                    const Icon = option.icon;
                    const selected = paymentMethod === option.id;
                    return (
                      <label
                        key={option.id}
                        className={`flex cursor-pointer items-center gap-3.5 rounded-xl border p-4 transition-colors ${
                          selected
                            ? "border-[#123F91] bg-[#EAF3FA]/45"
                            : "border-[#E2E8F0] bg-white hover:border-[#BAE0F7]"
                        }`}
                      >
                        <input
                          type="radio"
                          name="paymentMethod"
                          value={option.id}
                          checked={selected}
                          onChange={() => setPaymentMethod(option.id)}
                          className="accent-[#123F91]"
                        />
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EAF3FA] text-[#123F91]">
                          <Icon className="h-4 w-4" />
                        </span>
                        <div>
                          <p className="text-sm font-semibold text-[#172B4D]">
                            {option.label}
                          </p>
                          <p className="text-xs text-[#64748B]">
                            {option.desc}
                          </p>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </div>
            </section>
          </div>

          {/* Right Summary Column */}
          <aside className="lg:col-span-4">
            <div className="sticky top-32 space-y-4">
              <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white">
                <div className="border-b border-[#EEF3F9] px-5 py-4">
                  <h2 className="text-sm font-bold uppercase tracking-[0.14em] text-[#172B4D]">
                    Price Details
                  </h2>
                </div>

                <div className="p-5 space-y-4">
                  <ul className="max-h-64 divide-y divide-[#F1F5F9] overflow-y-auto pr-1">
                    {cartItems.map(({ product, quantity, lineTotal }) => (
                      <li
                        key={product.id}
                        className="flex items-center gap-3 py-3 first:pt-0"
                      >
                        <img
                          src={product.images[0]}
                          alt={product.name}
                          className="h-12 w-12 shrink-0 rounded-lg border border-[#E2E8F0] bg-[#F6FAFE] object-contain p-1"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-xs font-semibold text-[#172B4D]">
                            {product.name}
                          </p>
                          <p className="text-[11px] text-[#64748B]">
                            Qty: {quantity} · {product.packSize}
                          </p>
                        </div>
                        <span className="shrink-0 text-xs font-bold text-[#172B4D]">
                          {formatCurrency(lineTotal)}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="space-y-2 border-t border-[#EEF3F9] pt-4 text-sm">
                    <div className="flex justify-between text-[#64748B]">
                      <span>Subtotal (MRP)</span>
                      <span>{formatCurrency(subtotalMrp)}</span>
                    </div>
                    <div className="flex justify-between font-medium text-emerald-700">
                      <span>Product Discount</span>
                      <span>-{formatCurrency(productDiscount)}</span>
                    </div>
                    <div className="flex justify-between text-[#64748B]">
                      <span>Delivery Charges</span>
                      <span>
                        {shippingCharge === 0 ? (
                          <span className="font-medium text-emerald-700">
                            Free
                          </span>
                        ) : (
                          formatCurrency(shippingCharge)
                        )}
                      </span>
                    </div>
                    <div className="flex justify-between border-t border-[#E2E8F0] pt-3 text-base font-bold text-[#172B4D]">
                      <span>Total Amount</span>
                      <span className="text-[#123F91]">
                        {formatCurrency(finalTotal)}
                      </span>
                    </div>
                  </div>

                  {productDiscount > 0 && (
                    <p className="rounded-lg bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-700">
                      You will save {formatCurrency(productDiscount)} on this
                      order.
                    </p>
                  )}

                  <button
                    type="button"
                    onClick={handlePlaceOrder}
                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#123F91] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#087CC5] cursor-pointer"
                  >
                    <ShieldCheck className="h-4 w-4" />
                    Place Order
                  </button>

                  <p className="flex items-center justify-center gap-1.5 text-[11px] text-[#64748B]">
                    <Truck className="h-3.5 w-3.5 text-[#087CC5]" />
                    Safe and secure checkout
                  </p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
