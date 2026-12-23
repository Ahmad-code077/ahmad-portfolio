import { InlineBooking } from './InlineBooking';

export const Booking: React.FC = () => (
    <section id="book" className="mt-28 scroll-mt-20">
        <h2 className="text-[15px] text-soft">Book a call</h2>
        <p className="mt-3 max-w-lg text-[17px] leading-relaxed text-soft">
            30 minutes on video. Pick a day and a time; you&apos;ll only see slots when I&apos;m free.
        </p>
        {/* The frame must be wider than the card or Cal.com stacks the times under the calendar; its 720px card sits centred in it. */}
        <div className="mt-6 md:relative md:left-1/2 md:w-[min(52rem,calc(100vw-3rem))] md:-translate-x-1/2 md:overflow-hidden">
            {/* Trims the 80px footer strip Cal.com draws under the card (none on mobile). */}
            <div className="md:-mb-[78px]">
                <InlineBooking />
            </div>
        </div>
    </section>
);
