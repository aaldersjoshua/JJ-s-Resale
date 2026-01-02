import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Moon, Sun } from "lucide-react";
// TODO (Stripe): npm install @stripe/stripe-js and import loadStripe when enabling payments
// import { loadStripe } from "@stripe/stripe-js";

// JJ's Resale LLC Main Component
// MANUAL EDITING NOTES:
// 1. Replace /public/logo.png with your logo OR remove the <img> tag if desired
// 2. Edit products[] below to manage inventory
// 3. Stripe, backend, and SEO hooks are marked clearly as TODOs

export default function JJsResale() {
  const [dark, setDark] = useState(true);
  const [cart, setCart] = useState([]);
  const [ageVerified, setAgeVerified] = useState(false);

  const products = [
    { id: 1, name: "Vintage TCG Booster Pack", price: 19.99, restricted: false, image: "/products/tcg.jpg" },
    { id: 2, name: "Collector Sword Replica", price: 149.99, restricted: true, image: "/products/sword.jpg" },
    { id: 3, name: "Retro Action Figure", price: 29.99, restricted: false, image: "/products/figure.jpg" }
  ];

  const addToCart = (product) => {
    if (product.restricted && !ageVerified) {
      alert("You must verify you are 18+ to purchase this item.");
      return;
    }
    setCart([...cart, product]);
  };

  // TODO (Stripe): const stripePromise = loadStripe("pk_live_YOUR_PUBLISHABLE_KEY");

  const checkout = async () => {
    // TODO (Stripe): Replace with real Stripe redirect when backend is added
    // const stripe = await stripePromise;
    // const res = await fetch("/api/create-checkout-session", { method: "POST", headers: {"Content-Type":"application/json"}, body: JSON.stringify({ cart })});
    // const session = await res.json();
    // await stripe.redirectToCheckout({ sessionId: session.id });
    alert("Stripe checkout stub. Backend will create session and redirect.");
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className={dark ? "dark bg-black text-white min-h-screen" : "bg-white text-black min-h-screen"}>
      {/* Header */}
      <header className="flex items-center justify-between p-6 border-b border-gray-700">
        <div className="flex items-center gap-4">
          <img src="/logo.png" alt="JJ's Resale LLC Logo" className="h-12 w-auto" />
          <h1 className="text-3xl font-extrabold tracking-wide">JJ&apos;s Resale LLC</h1>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" onClick={() => setDark(!dark)}>
            {dark ? <Sun /> : <Moon />}
          </Button>
          {/* TODO: Replace alert with Stripe Checkout redirect */}
          <Button onClick={checkout}
            >
            <ShoppingCart className="mr-2" /> Cart ({cart.length})
          </Button>
        </div>
      </header>

      {/* Hero */}
      <section className="p-10 text-center">
        <h2 className="text-5xl font-black mb-4">From Cards to Swords.<br />If It&apos;s Cool, We Sell It.</h2>
        <p className="text-lg opacity-80 max-w-2xl mx-auto">
          Collectibles. TCG Cards. Knives. Swords. Toys. New. Used. Weird. Legendary.
          JJ&apos;s Resale LLC is your one-stop shop for controlled chaos.
        </p>
        <Button className="mt-6 text-lg px-8 py-6">Shop the Madness</Button>
      </section>

      {/* Shop */}
      <section className="p-10">
        <h2 className="text-4xl font-black mb-6 text-center">Shop Inventory</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {products.map((item) => (
            <Card key={item.id} className="hover:scale-105 transition-transform">
              <CardContent className="p-6">
                <img src={item.image} alt={item.name} className="w-full h-48 object-cover rounded mb-3" />
                <h3 className="text-2xl font-bold">{item.name}</h3>
                <p className="mt-2 opacity-80">${item.price.toFixed(2)}</p>
                {item.restricted && (
                  <p className="text-red-400 text-sm mt-1">18+ Restricted Item</p>
                )}
                <Button className="mt-4 w-full" onClick={() => addToCart(item)}>
                  Add to Cart
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* About */}
      <section className="p-10 max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold mb-4">About JJ&apos;s Resale</h2>
        <p className="opacity-85">
          JJ&apos;s Resale LLC was built by collectors, for collectors. We hunt down unique inventory
          so you don&apos;t have to. Yes, we sell swords. No, we don&apos;t judge what you collect.
          Everything we sell is authentic, inspected, and shipped with care.
        </p>
      </section>

      {/* Sell / Trade */}
      <section className="p-10 bg-purple-900/20 text-center">
        <h2 className="text-4xl font-black mb-4">Sell or Trade With Us</h2>
        <p className="opacity-85 max-w-2xl mx-auto mb-6">
          Got collectibles collecting dust? Cards sitting in a box? Blades that deserve a new home?
          Bring them to JJ&apos;s Resale. We buy, sell, and trade with fair pricing and zero nonsense.
        </p>
        <form className="max-w-xl mx-auto space-y-4" onSubmit={(e) => { e.preventDefault(); alert("Trade request stub. Connect email/backend later."); }}>
          <input className="w-full p-3 rounded bg-black/40 border border-gray-600" placeholder="Your Name" />
          <input className="w-full p-3 rounded bg-black/40 border border-gray-600" placeholder="Email Address" />
          <textarea className="w-full p-3 rounded bg-black/40 border border-gray-600" placeholder="What are you selling or trading?" />
          <Button className="w-full">Submit Trade Request</Button>
        </form>
      </section>

      {/* Age Restriction */}
      <section className="p-10 bg-red-900/30 text-center">
        <h3 className="text-2xl font-bold">Age-Restricted Items</h3>
        <p className="opacity-80 max-w-xl mx-auto mb-4">
          Some items are restricted to customers 18+. Valid ID may be required for purchase
          and shipping compliance.
        </p>
        {!ageVerified && (
          <Button variant="outline" onClick={() => setAgeVerified(true)}>
            I Confirm I Am 18+
          </Button>
        )}
      </section>

      {/* Footer */}
      <footer className="p-6 text-center opacity-70 space-y-2">
        <p>© {new Date().getFullYear()} JJ&apos;s Resale LLC. All rights reserved.</p>
        <p className="text-sm">Shipping • Returns • Age Verification • Privacy Policy</p>
        <p className="text-xs">All weapons comply with applicable laws. Age verification enforced.</p>
        <p className="text-xs">Manual inventory • Secure Stripe checkout • Collector owned & operated</p>
      </footer>
    </div>
  );
}
