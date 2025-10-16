import { testimonials } from "@/lib/siteData";

export function TestimonialsSection() {
  return (
    <section className="container" aria-labelledby="voices-title">
      <span className="pill">Cart Buzz</span>
      <h2 className="section-title" id="voices-title">
        Voices from the line
      </h2>
      <p className="section-subtitle">
        We keep it conversational while your order sears. Here&apos;s what our regulars are saying between
        bites.
      </p>
      <div className="grid grid-3" role="list">
        {testimonials.map((testimonial) => (
          <figure className="testimonial" key={testimonial.name} role="listitem">
            <blockquote>&ldquo;{testimonial.quote}&rdquo;</blockquote>
            <footer>
              <cite>{testimonial.name}</cite>
              <small>{testimonial.detail}</small>
            </footer>
          </figure>
        ))}
      </div>
    </section>
  );
}
