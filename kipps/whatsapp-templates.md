# Kipps WhatsApp templates

Two approved template messages power the `cod-order-confirmation` campaign. The exact approved wording lives in the Kipps / WhatsApp template manager; the copy below is the reference structure used by the workflow.

## 1. `cod_order_confirmation`

Sent by the **Confirm Order Message** node (WhatsApp Template node) as soon as the campaign webhook creates or updates the Contact.

- **Template name:** `cod_order_confirmation`
- **Variables:** customer name, `order_id`, `product`, `amount`, delivery `address`
- **Quick-reply buttons:**
  1. `Confirm order`
  2. `Change address`
  3. `Cancel order`

Reference copy:

> Hi {{first_name}}, please confirm your COD order **{{order_id}}** for **{{product}}** of **Rs. {{amount}}**, to be delivered to {{address}}.
> Tap a button below to confirm, change your address, or cancel. Reply here if you have a question.

The buttons are the entry point for the WhatsApp agent (`COD Guardian`). After the first message is sent, the customer's replies are handled by the agent, not by the campaign.

## 2. `cod_order_reminder`

Sent by the **Follow-up if no reply** node when the customer has not answered.

- **Template name:** `cod_order_reminder`
- **Timing:** one hour after the first message (`cod_order_confirmation`) is **read**.
- **Variables:** customer name, `order_id`, `product`

Reference copy:

> Hi {{first_name}}, we are still holding your COD order **{{order_id}}** for **{{product}}**. Please reply here to confirm, change the address, or cancel so we can ship it.

## Delivery window and cost notes

- Campaign messages are only sent between **9 AM and 8 PM IST**. Outside that window Kipps holds them until the window opens.
- The reminder depends on read receipts being enabled on the customer's phone.
- Each accepted order sends one paid template message (`cod_order_confirmation`); the reminder is a second template message.
- Do not pause the campaign in Kipps. It must stay **Active**.
