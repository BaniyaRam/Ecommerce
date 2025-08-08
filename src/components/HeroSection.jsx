export default function HeroSection() {
  return (
    <section className="px-8 py-12">
      <div className="mb-10 text-center">
        <h1 className="mt-4 text-4xl font-bold md:text-5xl">
          Elevate Your Style With
          <br />
          <span className="text-black">Bold Fashion</span>
        </h1>
        <br />
        <br />
        <div className="flex text-sm md:text-9xl gap-9">
          <img src="/p1.jpg" className="rounded-full w-60 h-60" />
          <img src="/p2.jpg" className="rounded-full w-60 h-60" />
          <img src="/p3.jpg" className="rounded-full w-60 h-60" />
          <img src="/p4.jpg" className="rounded-full w-60 h-60" />
        </div>
      </div>
    </section>
  );
}
