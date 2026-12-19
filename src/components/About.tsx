const About = () => {
  return (
    <section id="about" className="py-20 md:py-32 bg-background" aria-labelledby="about-heading">
      <div className="container mx-auto px-4">
        <article className="max-w-4xl mx-auto">
          <header className="text-center mb-12">
            <h2 id="about-heading" className="text-3xl md:text-5xl font-heading font-semibold text-foreground mb-6 uppercase tracking-wide">
              About Aziza Home
            </h2>
            <div className="w-20 h-1 bg-primary mx-auto mb-8" />
          </header>

          <div className="space-y-6 text-lg text-foreground/80 leading-relaxed">
            <p>
              At Aziza Home, we believe that a well-designed space is essential to living well. Our philosophy merges the timeless minimalism of Japanese design with the warm functionality of Scandinavian aesthetics—creating interiors that are both beautiful and livable. We specialize in turnkey furnishing packages for Dubai apartments, serving investors, expats, and holiday home owners across premium areas including Dubai Marina, Downtown Dubai, Business Bay, and Dubai Harbour.
            </p>
            <p>
              With years of experience in interior design and furniture production, we create harmonious spaces that reflect your personal style while delivering move-in ready solutions. Whether you're an investor seeking to increase rental value, a relocating professional needing expat home setup, or a property owner looking for holiday home furnishing in Dubai, our complete apartment setup service handles everything remotely—from furniture selection to delivery and installation.
            </p>
            <p>
              From concept to completion, our A-Z packages cover furniture, lighting, rugs, decor and, in Premium and Luxury, feature walls, chosen to last in a rental. Most apartments are ready 7–20 days after confirmation and building access, depending on the package and layout, so your unit can start earning sooner.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            <div className="text-center">
              <div className="text-4xl font-heading font-semibold text-primary mb-2">7–20 days</div>
              <div className="text-muted-foreground">From confirmation to ready</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-heading font-semibold text-primary mb-2">3 packages</div>
              <div className="text-muted-foreground">From AED 26,000</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-heading font-semibold text-primary mb-2">13 areas</div>
              <div className="text-muted-foreground">Across Dubai</div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
};

export default About;
