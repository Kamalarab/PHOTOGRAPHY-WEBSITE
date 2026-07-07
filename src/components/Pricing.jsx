const plans = [
  {
    name: 'Starter',
    price: '199',
    description: 'Perfect for beginners looking to build their portfolio.',
    features: [
      '2-hour photo session',
      '30 edited digital photos',
      'Online gallery access',
      'Basic retouching',
    ],
    popular: false,
  },
  {
    name: 'Professional',
    price: '499',
    description: 'Ideal for businesses and serious creators.',
    features: [
      '4-hour photo session',
      '100 edited digital photos',
      'Online gallery access',
      'Advanced retouching',
      'Print release',
      '1 revision round',
    ],
    popular: true,
  },
  {
    name: 'Premium',
    price: '999',
    description: 'The ultimate full-service photography package.',
    features: [
      'Full-day photo session',
      '250+ edited digital photos',
      'Online gallery access',
      'Premium retouching',
      'Print release',
      'Unlimited revisions',
      'Photo album (20 pages)',
      '2nd photographer',
    ],
    popular: false,
  },
]

function Pricing() {
  return (
    <section className="pricing-section" id="pricing">
      <div className="section-header">
        <h2>Choose Your Plan</h2>
        <p>Flexible packages tailored to your photography needs</p>
      </div>
      <div className="pricing-grid">
        {plans.map((plan) => (
          <div key={plan.name} className={`pricing-card ${plan.popular ? 'popular' : ''}`}>
            {plan.popular && <span className="popular-badge">Most Popular</span>}
            <h3 className="plan-name">{plan.name}</h3>
            <div className="plan-price">
              <span className="currency">$</span>
              <span className="amount">{plan.price}</span>
            </div>
            <p className="plan-description">{plan.description}</p>
            <ul className="plan-features">
              {plan.features.map((feature, i) => (
                <li key={i}>
                  <svg viewBox="0 0 20 20" className="check-icon" aria-hidden="true">
                    <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" />
                  </svg>
                  {feature}
                </li>
              ))}
            </ul>
            <button className="btn btn-primary plan-btn">Sign Up Now</button>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Pricing
