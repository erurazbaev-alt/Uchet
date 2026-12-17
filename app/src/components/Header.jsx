function Header({ title, subtitle }) {
  return (
    <header>
      <h1 className="mb-8 text-3xl font-bold text-burgundy sm:text-4xl">
        {title}
      </h1>
      <p className="sr-only">{subtitle}</p>
    </header>
  )
}

export default Header
