# Demo script and pre-recording checklist

Target: **5 minutes maximum**. Record between **9 AM and 8 PM IST** so WhatsApp template messages are delivered immediately. Use the owner's own or consented test number (masked in docs as `91XXXXXX6139`).

## Before recording

- [ ] n8n workflow is **Published** and the production `/webhook/` URL is in `frontend/app.js`.
- [ ] Webhook **Allowed Origins (CORS)** includes the form origin (`*` is fine for the demo).
- [ ] Kipps campaign `cod-order-confirmation` is **Active**; both templates are approved.
- [ ] COD Guardian agent is enabled with Gemini, `manage_contact` and `notify_team_on_whatsapp`.
- [ ] Support team WhatsApp number is set for escalation alerts.
- [ ] Test phone has WhatsApp, read receipts enabled and notifications on.
- [ ] Local form runs at `http://localhost:5500` (or the deployed URL).
- [ ] Browser zoom and font size are readable in the recording.

## Timed script

| Time | Show | Say / point out |
| --- | --- | --- |
| 0:00–0:30 | Title and problem | COD RTO losses in India; fake, incomplete and abandoned orders ship and come back. |
| 0:30–1:00 | Architecture diagram | Form → n8n → Kipps Contact → template → agent → reminder/escalation. |
| 1:00–1:45 | Frontend | Fill the **High risk** preset, show validation, consent, submit. |
| 1:45–2:15 | n8n execution | Webhook → Validate → Pincode Check → Code risk score → Risk Router → High-risk alert → HTTP to Kipps → Respond. |
| 2:15–2:45 | Kipps Contact | New Contact with `stage = New`, `risk_level = High`, order ID, amount, address. |
| 2:45–3:30 | WhatsApp confirmation | Three buttons: Confirm order, Change address, Cancel order. Tap **Change address**, send a full address in Hinglish, show the agent updating it. |
| 3:30–4:00 | Reminder and cancel | Show the reminder template timing (one hour after read) and a cancellation reply updating `stage = Cancelled`. |
| 4:00–4:30 | Escalation | Ask for a human/refund; show `stage = Escalated`, the team alert and the Inbox handover. |
| 4:30–5:00 | Close | Risk rules, language support, what is next. Show the repo and live URL. |

## After recording

- [ ] Check the n8n execution is green and uses the production URL.
- [ ] Check the Kipps Contact has the correct `order_id`, `amount`, `risk_level` and stage.
- [ ] Confirm the WhatsApp replies match the agent prompt and language.
- [ ] Add the video link to `README.md`.
- [ ] Do not include real phone numbers, API keys or customer data in the video or screenshots.
