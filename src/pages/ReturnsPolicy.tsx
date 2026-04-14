const ReturnsPolicy = () => {
  return (
    <div className="container mx-auto px-4 py-16 max-w-3xl">
      <h1 className="font-display font-bold text-3xl md:text-4xl mb-8">Returns & Refund Policy</h1>

      <div className="prose prose-sm max-w-none space-y-6 text-muted-foreground">
        <p>
          At Advanced Peptides Australia, we are committed to delivering high-quality research-grade products. Due to the nature of our products, we maintain a strict returns and refund policy as outlined below.
        </p>

        <h2 className="font-display font-semibold text-lg text-foreground">Eligibility for Refunds</h2>
        <p>Refunds are only available in the following circumstances:</p>
        <ul className="list-disc pl-6 space-y-2">
          <li>
            <strong className="text-foreground">Damaged Goods:</strong> If your order arrives damaged, you must contact us within 48 hours of delivery with photographic evidence of the damage. We will arrange a replacement or full refund at our discretion.
          </li>
          <li>
            <strong className="text-foreground">Order Not Dispatched:</strong> If your order has not yet been dispatched, you may request a full refund by contacting us before shipment.
          </li>
        </ul>

        <h2 className="font-display font-semibold text-lg text-foreground">Non-Refundable Circumstances</h2>
        <p>We are unable to offer refunds or returns in the following cases:</p>
        <ul className="list-disc pl-6 space-y-2">
          <li>Change of mind after the order has been dispatched</li>
          <li>Products that have been opened or used</li>
          <li>Incorrect shipping details provided by the customer</li>
          <li>Delays caused by the courier or postal service</li>
        </ul>

        <h2 className="font-display font-semibold text-lg text-foreground">How to Request a Refund</h2>
        <p>
          To request a refund, please email us at{" "}
          <a href="mailto:advancedpeptidesau@gmail.com" className="text-primary hover:underline">
            advancedpeptidesau@gmail.com
          </a>{" "}
          with your order number, a description of the issue, and any supporting photos. We aim to respond within 24–48 hours.
        </p>

        <h2 className="font-display font-semibold text-lg text-foreground">Refund Processing</h2>
        <p>
          Approved refunds will be processed to the original payment method within 5–10 business days.
        </p>
      </div>
    </div>
  );
};

export default ReturnsPolicy;
