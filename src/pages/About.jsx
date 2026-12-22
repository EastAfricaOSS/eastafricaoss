import SEO from '../components/SEO.jsx'

const values = [
  ['Open by default', 'We share code, knowledge and decisions in the open so trust can grow.'],
  ['Secure by design', 'Security and privacy are part of every project from the start.'],
  ['Community first', 'People come before projects. Everyone is welcome and respected.'],
  ['Built for East Africa', 'We solve real problems for our region and share them with the world.']
]

export default function About() {
  return (
    <section className="mx-auto max-w-[760px] px-6 pb-12 pt-8">
      <SEO
        title="About EastAfricaOSS | Our Open Source Community"
        description="Learn about EastAfricaOSS, a welcoming open source and security community connecting people across Uganda, Kenya, Tanzania, and the wider region."
        path="/about"
      />
      <h1>About us</h1>
      <p className="max-w-[640px] text-[1.15rem] text-muted">
        EastAfricaOSS is a community that helps East African developers contribute to open source
        and build secure software.
      </p>
      <h2>Our mission</h2>
      <p>To grow a strong, welcoming open source community in East Africa by giving people the skills, tools and connections to contribute with confidence.</p>
      <h2>Our vision</h2>
      <p>An East Africa that does not only use open source but helps lead it.</p>
      <h2>Our values</h2>
      <div className="mt-4 grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-4">
        {values.map(([title, text]) => (
          <div className="rounded-xl border border-line bg-panel p-5 text-cream" key={title}>
            <h3 className="my-[.4rem]">{title}</h3>
            <p className="my-[.3rem] text-muted">{text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
