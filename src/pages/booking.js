// src/pages/booking.js
import Seo from '@/components/Seo';
import BookingFormCompact from '@/components/BookingFormCompact';
import PageHeader from '@/components/PageHeader';

export default function Booking() {
  return (
    <>
      <Seo title="Book an Appointment | Golden Nails Golden Valley, MN" description="Book your manicure, pedicure, full set or waxing online in under a minute. Live availability at Golden Nails in Golden Valley, MN." path="/booking" />

      <section className="pt-28 md:pt-36 pb-10">
        <div className="max-w-3xl mx-auto px-5 sm:px-6">
          <div className="mb-10">
            <PageHeader eyebrow="Reserve your spot" title="Book an appointment">
              Choose a date, pick a time, and confirm your details. Availability updates in real time.
            </PageHeader>
          </div>

          <div className="card p-6 md:p-10">
            <BookingFormCompact />
          </div>
        </div>
      </section>
    </>
  );
}
