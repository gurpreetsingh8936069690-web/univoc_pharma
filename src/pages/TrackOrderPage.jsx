import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Clock,
  MapPin,
  Package,
  Search,
  Truck,
} from "lucide-react";
import { useStore } from "../context/StoreContext";
import { formatCurrency } from "../data/products";

const TRACKING_STEPS = [
  {
    key: "Confirmed",
    label: "Order Confirmed",
    description: "We have received your order.",
  },
  {
    key: "Packed",
    label: "Packed",
    description: "Your items are being packed.",
  },
  {
    key: "Shipped",
    label: "Shipped",
    description: "Your order has been handed to the courier.",
  },
  {
    key: "Out for Delivery",
    label: "Out for Delivery",
    description: "Your order is on its way to you.",
  },
  {
    key: "Delivered",
    label: "Delivered",
    description: "Your order has been delivered.",
  },
];

function getStepIndex(status) {
  const value = (status || "Confirmed").toLowerCase();
  if (value.startsWith("deliver")) return 4;
  if (value.includes("out for delivery")) return 3;
  if (value.startsWith("ship")) return 2;
  if (value.startsWith("pack")) return 1;
  return 0;
}

function formatPlacedAt(order) {
  if (order.placedAt) {
    return new Date(order.placedAt).toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  }
  return order.date;
}

export function TrackOrderPage() {
  const { orders } = useStore();
  const [searchParams] = useSearchParams();
  const initialId = searchParams.get("orderId") ?? "";

  const [orderIdInput, setOrderIdInput] = useState(initialId);
  const [trackedId, setTrackedId] = useState(initialId.trim());

  const trackedOrder = useMemo(() => {
    if (!trackedId) return null;
    return (
      orders.find(
        (order) => order.id.toLowerCase() === trackedId.toLowerCase()
      ) ?? null
    );
  }, [orders, trackedId]);

  const recentOrders = orders.slice(0, 5);

  const handleTrack = (e) => {
    e.preventDefault();
    setTrackedId(orderIdInput.trim());
  };

  const handleSelectOrder = (id) => {
    setOrderIdInput(id);
    setTrackedId(id);
  };

  const stepIndex = trackedOrder
    ? getStepIndex(trackedOrder.status)
    : 0;

  return (
    <div className="bg-[#F5F8FC] min-h-[80vh] py-8 sm:py-10">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#087CC5]">
            Order Tracking
          </p>
          <h1 className="mt-1 font-editorial text-3xl sm:text-4xl text-[#172B4D]">
            Track Your Order
          </h1>
          <p className="mx-auto mt-2 max-w-md text-sm text-[#64748B]">
            Enter your order ID to check the current status of your order. No
            login required.
          </p>
        </div>

        {/* Search Form */}
        <form
          onSubmit={handleTrack}
          noValidate
          className="mx-auto mt-6 flex max-w-lg flex-col gap-2 rounded-xl border border-[#E2E8F0] bg-white p-3 sm:flex-row"
        >
          <div className="flex flex-1 items-center gap-2.5 rounded-lg border border-[#CBD5E1] px-3 focus-within:border-[#087CC5]">
            <Search className="h-4 w-4 shrink-0 text-[#64748B]" />
            <input
              type="text"
              value={orderIdInput}
              onChange={(e) => setOrderIdInput(e.target.value)}
              placeholder="Enter Order ID (e.g. UV-1234)"
              aria-label="Order ID"
              className="w-full bg-transparent py-2.5 text-sm text-[#172B4D] placeholder:text-[#94A3B8] focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="shrink-0 rounded-lg bg-[#123F91] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#087CC5] cursor-pointer"
          >
            Track Order
          </button>
        </form>

        {/* Result */}
        {trackedId && !trackedOrder && (
          <div className="mx-auto mt-6 flex max-w-lg items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>
              No order found with ID{" "}
              <strong className="font-semibold">{trackedId}</strong> on this
              device. Please check the order ID and try again.
            </span>
          </div>
        )}

        {trackedOrder && (
          <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-12">
            {/* Status & Timeline */}
            <div className="lg:col-span-7 space-y-5">
              <section className="rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-6">
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#EEF3F9] pb-4">
                  <div>
                    <p className="text-xs text-[#64748B]">Order ID</p>
                    <p className="mt-0.5 text-lg font-bold text-[#172B4D]">
                      {trackedOrder.id}
                    </p>
                    <p className="mt-1 text-xs text-[#64748B]">
                      Placed on {formatPlacedAt(trackedOrder)}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EAF3FA] px-3 py-1 text-xs font-semibold text-[#123F91]">
                    <Truck className="h-3.5 w-3.5" />
                    {TRACKING_STEPS[stepIndex].label}
                  </span>
                </div>

                {trackedOrder.estimatedDelivery && (
                  <div className="mt-4 flex items-center gap-2 rounded-lg border border-[#CFE3F4] bg-[#F8FBFE] px-3.5 py-2.5 text-xs text-[#172B4D]">
                    <Clock className="h-4 w-4 shrink-0 text-[#087CC5]" />
                    <span>
                      Estimated delivery:{" "}
                      <strong className="font-semibold">
                        {trackedOrder.estimatedDelivery}
                      </strong>
                    </span>
                  </div>
                )}

                <ol className="mt-6 space-y-0">
                  {TRACKING_STEPS.map((step, index) => {
                    const isCompleted = index < stepIndex;
                    const isCurrent = index === stepIndex;
                    const isReached = index <= stepIndex;
                    const isLast = index === TRACKING_STEPS.length - 1;
                    return (
                      <li key={step.key} className="flex gap-3.5">
                        <div className="flex flex-col items-center">
                          <span
                            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 text-xs font-bold ${
                              isReached
                                ? "border-[#123F91] bg-[#123F91] text-white"
                                : "border-[#CBD5E1] bg-white text-[#94A3B8]"
                            }`}
                          >
                            {isCompleted ? (
                              <Check className="h-4 w-4" />
                            ) : (
                              index + 1
                            )}
                          </span>
                          {!isLast && (
                            <span
                              className={`my-0.5 w-0.5 flex-1 ${
                                index < stepIndex ? "bg-[#123F91]" : "bg-[#E2E8F0]"
                              }`}
                            />
                          )}
                        </div>
                        <div className={`pb-5 ${isLast ? "pb-0" : ""}`}>
                          <p
                            className={`text-sm font-semibold ${
                              isReached ? "text-[#172B4D]" : "text-[#94A3B8]"
                            }`}
                          >
                            {step.label}
                            {isCurrent && (
                              <span className="ml-2 rounded-full bg-[#EAF3FA] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-[#123F91]">
                                Current
                              </span>
                            )}
                          </p>
                          <p
                            className={`mt-0.5 text-xs ${
                              isReached ? "text-[#64748B]" : "text-[#94A3B8]"
                            }`}
                          >
                            {step.description}
                          </p>
                          {index === 0 && trackedOrder.placedAt && (
                            <p className="mt-1 text-[11px] text-[#94A3B8]">
                              {formatPlacedAt(trackedOrder)}
                            </p>
                          )}
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </section>
            </div>

            {/* Order Details */}
            <aside className="lg:col-span-5 space-y-5">
              <section className="rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-6">
                <h2 className="text-sm font-bold uppercase tracking-[0.14em] text-[#172B4D]">
                  Order Details
                </h2>

                <div className="mt-4 space-y-3 text-sm">
                  <div className="flex justify-between gap-3">
                    <span className="text-[#64748B]">Payment</span>
                    <span className="text-right font-semibold text-[#172B4D]">
                      {trackedOrder.paymentMethod}
                    </span>
                  </div>
                  <div className="flex justify-between gap-3">
                    <span className="text-[#64748B]">Total</span>
                    <span className="font-bold text-[#123F91]">
                      {formatCurrency(trackedOrder.total)}
                    </span>
                  </div>
                  <div className="border-t border-[#EEF3F9] pt-3">
                    <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-[#64748B]">
                      <MapPin className="h-3.5 w-3.5 text-[#087CC5]" />
                      Delivery Address
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#172B4D]">
                      {trackedOrder.shippingAddress}
                    </p>
                  </div>
                </div>

                {trackedOrder.items?.length > 0 && (
                  <div className="mt-4 border-t border-[#EEF3F9] pt-4">
                    <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-[#64748B]">
                      <Package className="h-3.5 w-3.5 text-[#087CC5]" />
                      Items ({trackedOrder.items.length})
                    </p>
                    <ul className="mt-3 max-h-64 divide-y divide-[#F1F5F9] overflow-y-auto pr-1">
                      {trackedOrder.items.map((item, idx) => (
                        <li
                          key={`${item.productId}-${idx}`}
                          className="flex items-center gap-3 py-2.5 first:pt-0"
                        >
                          {item.image && (
                            <img
                              src={item.image}
                              alt={item.name}
                              className="h-11 w-11 shrink-0 rounded-lg border border-[#E2E8F0] bg-[#F6FAFE] object-contain p-1"
                            />
                          )}
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-xs font-semibold text-[#172B4D]">
                              {item.name}
                            </p>
                            <p className="text-[11px] text-[#64748B]">
                              Qty: {item.quantity}
                            </p>
                          </div>
                          <span className="shrink-0 text-xs font-bold text-[#172B4D]">
                            {formatCurrency(item.unitPrice * item.quantity)}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </section>
            </aside>
          </div>
        )}

        {/* Recent Orders */}
        {recentOrders.length > 0 && (
          <section className="mt-8 rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-6">
            <h2 className="text-sm font-bold uppercase tracking-[0.14em] text-[#172B4D]">
              Recent Orders on This Device
            </h2>
            <p className="mt-1 text-xs text-[#64748B]">
              Select an order to view its tracking status.
            </p>
            <ul className="mt-4 divide-y divide-[#F1F5F9]">
              {recentOrders.map((order) => (
                <li
                  key={order.id}
                  className="flex flex-wrap items-center justify-between gap-3 py-3"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#172B4D]">
                      {order.id}
                    </p>
                    <p className="text-xs text-[#64748B]">
                      {order.date} · {order.items?.length ?? 0}{" "}
                      {order.items?.length === 1 ? "item" : "items"} ·{" "}
                      {formatCurrency(order.total)}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#EAF3FA] px-2.5 py-1 text-[11px] font-semibold text-[#123F91]">
                      <CheckCircle2 className="h-3 w-3" />
                      {order.status || "Confirmed"}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleSelectOrder(order.id)}
                      className="rounded-lg border border-[#CFE3F4] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#123F91] transition-colors hover:bg-[#EAF3FA] cursor-pointer"
                    >
                      Track
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        )}

        <p className="mt-8 text-center text-xs text-[#64748B]">
          Need help with your order?{" "}
          <Link
            to="/shop"
            className="font-semibold text-[#123F91] hover:text-[#087CC5]"
          >
            Continue shopping
          </Link>
        </p>
      </div>
    </div>
  );
}
