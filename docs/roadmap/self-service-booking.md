# Future feature: Client self-service booking

**Status:** Planned; not part of the first version.

## Purpose

Let a professional optionally share a booking link so clients can choose an available appointment themselves. The first version continues to support appointments entered by the professional or their secretary after a phone call.

## Proposed client flow

1. The professional enables online booking and chooses which services, availability, and cancellation policy are bookable.
2. The client opens the professional's booking link, selects a service and available time, and enters their contact details.
3. Before confirming, the client provides a card for a **€5 appointment guarantee**. The payment provider authorizes the amount; Donna must not store raw card details.
4. If the client attends, the professional marks the appointment as attended and Donna asks the payment provider to release the authorization. The client is not charged the €5.
5. If the client cancels under the professional's configured fee policy or does not attend, Donna captures the €5 fee. The client sees this policy before confirming the appointment.

The professional must be able to enable or disable online booking. Manually entered appointments must continue to work without a card authorization.

## Product requirements

- Show only available slots and prevent two clients from booking the same slot.
- Make the €5 guarantee and the cancellation/no-show policy clear before the client confirms.
- Track authorization, release, capture, failure, and appointment attendance states in the appointment record.
- Notify the client when a booking is confirmed, changed, cancelled, released, or charged.
- Keep the fee configurable by the professional, with €5 as the initial proposed default.
- Keep the booking workflow separate from health records; Donna does not add medical notes or medical history.
- Use the payment provider's hosted/tokenized card flow. Never store card number or CVV in Donna.
- Enforce payment and booking state changes on the backend, with idempotent handling of provider callbacks and an audit trail.

## Decisions to settle before implementation

- Which payment provider supports card authorization for the full period between booking and appointment, and what happens when that authorization expires.
- Whether cancellations are charged at any time or only after a configurable cutoff. The current product proposal is that a cancellation or no-show can incur the €5 fee, with the exact policy shown before booking.
- How a professional marks attendance, and whether an appointment left unmarked is eventually treated as a no-show.
- The handling of failed authorizations, rescheduling, partial captures, disputes, and provider fees.

## Acceptance criteria

- A professional can enable online booking and share a booking link.
- A client can book an available slot and provide a card through the payment provider without Donna storing raw card details.
- The client sees the guarantee and cancellation/no-show terms before confirming.
- For an attended appointment, Donna releases the €5 authorization and shows its status.
- For a chargeable cancellation or no-show, Donna captures the fee and records the result.
- A failed authorization does not create a confirmed online booking.
- Existing phone-booked appointments remain available without online booking or a card authorization.
