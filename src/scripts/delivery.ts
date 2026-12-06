/**
 * The delivery rule in the browser (cart and checkout).
 * Delivery is only offered when the cart is worth at least DELIVERY_MIN_ORDER.
 * The worth of the cart is ALWAYS worked out from the catalogue prices on the
 * page (by product code), never from prices saved in the visitor's browser.
 */
import {
  DELIVERY_MIN_ORDER,
  deliveryAvailableText,
  deliveryOptions,
  deliveryUnavailableText,
} from '../config';
import { formatPrice } from '../lib/format';
import { getCart, type CartItem } from './cart';

export const rand = formatPrice;
export const DELIVERY_KEY = 'earthecho_delivery_v1';
let firstCall = true;

let catalogueCache: Record<string, number> | null = null;

/** Product code (upper case) to catalogue price, from the JSON on the page. */
export function catalogue(): Record<string, number> {
  if (catalogueCache) return catalogueCache;
  try {
    const raw = document.getElementById('catalogue')?.textContent ?? '{}';
    catalogueCache = JSON.parse(raw) as Record<string, number>;
  } catch {
    catalogueCache = {};
  }
  return catalogueCache;
}

/** The catalogue price of an item, or undefined if the piece is not in the range. */
export function catalogueUnitPrice(item: CartItem): number | undefined {
  const p = catalogue()[item.code.toUpperCase()];
  return typeof p === 'number' ? p : undefined;
}

/** Price used for display: the catalogue price, falling back to the saved one. */
export function unitPrice(item: CartItem): number {
  return catalogueUnitPrice(item) ?? item.price;
}

/** Cart total shown to the customer. */
export function cartSubtotal(cart: CartItem[] = getCart()): number {
  return cart.reduce((sum, i) => sum + unitPrice(i) * i.qty, 0);
}

/**
 * The amount that counts towards the delivery minimum: catalogue prices only.
 * A piece that is not in the catalogue counts for nothing.
 */
export function qualifyingSubtotal(cart: CartItem[] = getCart()): number {
  return cart.reduce((sum, i) => sum + (catalogueUnitPrice(i) ?? 0) * i.qty, 0);
}

export function deliveryAllowed(cart: CartItem[] = getCart()): boolean {
  return qualifyingSubtotal(cart) >= DELIVERY_MIN_ORDER;
}

export function savedChoice(): 'collection' | 'delivery' {
  return localStorage.getItem(DELIVERY_KEY) === 'delivery' ? 'delivery' : 'collection';
}

export function saveChoice(id: string): void {
  localStorage.setItem(DELIVERY_KEY, id === 'delivery' ? 'delivery' : 'collection');
}

/**
 * Make the Delivery option match the cart: available at or above the minimum,
 * greyed out with an explanation below it, and switched back to Collect if it
 * was selected. Call whenever the cart changes. Returns whether delivery is allowed.
 */
export function applyDeliveryRule(): boolean {
  const cart = getCart();
  const allowed = deliveryAllowed(cart);
  const radios = document.querySelectorAll<HTMLInputElement>('input[name="delivery"]');
  const delivery = document.querySelector<HTMLInputElement>('input[name="delivery"][value="delivery"]');
  const collect = document.querySelector<HTMLInputElement>('input[name="delivery"][value="collection"]');
  if (!delivery || !collect) return allowed;

  delivery.disabled = !allowed;
  delivery.closest('.delivery-opt')?.classList.toggle('is-unavailable', !allowed);

  const noteEl = document.querySelector<HTMLElement>('[data-note-for="delivery"]');
  const opt = deliveryOptions.find((o) => o.id === 'delivery');
  if (noteEl) {
    if (allowed) {
      noteEl.textContent = opt?.note ?? deliveryAvailableText;
    } else {
      const short = DELIVERY_MIN_ORDER - qualifyingSubtotal(cart);
      noteEl.textContent = `${deliveryUnavailableText} Add ${rand(short)} more to qualify for delivery.`;
    }
  }

  // First time: restore the saved choice. After that: keep what the visitor picked.
  // Delivery is never kept while it is unavailable.
  const desired = firstCall ? savedChoice() : (Array.from(radios).find((r) => r.checked)?.value ?? 'collection');
  firstCall = false;
  const final = allowed && desired === 'delivery' ? 'delivery' : 'collection';
  radios.forEach((r) => (r.checked = r.value === final));
  saveChoice(final);
  return allowed;
}
