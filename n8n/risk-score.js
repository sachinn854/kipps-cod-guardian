// COD Order Guardian — n8n Code node ("Code in JavaScript", Run Once for All Items)
// Input:  POST body from the frontend (name, phone, order_id, product, address, amount)
// Output: normalized phone (+91) plus order fields for the Kipps campaign webhook.

const item = $input.first().json;

const name = String(item.name ?? "").trim();
const product = String(item.product ?? "").trim();
const address = String(item.address ?? "").trim();
const orderId = String(item.order_id ?? "").trim();
const amount = Number(item.amount);

// Phone: digits only, drop a leading 91 or 0, then add the 91 prefix for Kipps.
let digits = String(item.phone ?? "").replace(/\D/g, "");
if (digits.length === 12 && digits.startsWith("91")) digits = digits.slice(2);
if (digits.length === 11 && digits.startsWith("0")) digits = digits.slice(1);
const phone = digits.length === 10 ? `91${digits}` : digits;

// Rule-based risk score (maximum 5 points).
let score = 0;
if (!/\b\d{6}\b/.test(address)) score += 2; // address has no 6-digit pincode
if (address.length < 20) score += 1; // address shorter than 20 characters
if (amount >= 2000) score += 1; // amount is Rs. 2000 or more
if (amount >= 5000) score += 1; // amount is Rs. 5000 or more

// Risk level: High at 3+, Medium at 1 or 2, Low at 0.
const riskLevel = score >= 3 ? "High" : score >= 1 ? "Medium" : "Low";

return [
  {
    json: {
      name,
      first_name: name, // Becomes the Kipps contact's first name
      phone,
      order_id: orderId,
      product,
      address,
      amount,
      risk_score: score,
      risk_level: riskLevel,
      stage: "New",
    },
  },
];
