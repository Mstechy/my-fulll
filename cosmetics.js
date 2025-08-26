export default function Cosmetics() {
  return (
    <>
      <section>
        <h1>Cosmetics Collection</h1>
        <p>Explore our carefully selected beauty and skincare products for all your needs.</p>
      </section>

      <section>
        <div className="grid">
          <div className="card">
            <h3>Skincare Essentials</h3>
            <p>Moisturizers, cleansers, and serums for radiant skin.</p>
          </div>
          <div className="card">
            <h3>Makeup Must-Haves</h3>
            <p>Foundations, lipsticks, and eye palettes for every occasion.</p>
          </div>
          <div className="card">
            <h3>Hair Care</h3>
            <p>Shampoos, conditioners, and treatments for healthy hair.</p>
          </div>
          <div className="card">
            <h3>Nail Care</h3>
            <p>Polishes, gels, and accessories for beautiful nails.</p>
          </div>
        </div>
      </section>
    </>
  )
}