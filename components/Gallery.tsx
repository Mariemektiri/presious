const gallery = [
  ["gallery-1.svg", "sm:row-span-2"],
  ["gallery-2.svg", ""],
  ["gallery-3.svg", "sm:row-span-2"],
  ["gallery-4.svg", ""],
  ["gallery-5.svg", ""],
  ["gallery-6.svg", "sm:row-span-2"],
];

export default function Gallery() {
  return (
    <section className="bg-[#fff6f4] py-24 sm:py-28">
      <div className="section-shell">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow">Galerie</p>
          <h2 className="mt-4 font-serif text-4xl font-semibold sm:text-5xl">
            Une inspiration tendre, chic et lumineuse
          </h2>
        </div>

        <div className="mt-14 grid auto-rows-[220px] gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {gallery.map(([image, span]) => (
            <div
              key={image}
              className={`group overflow-hidden rounded-[1.75rem] bg-white shadow-luxe ${span}`}
            >
              <img
                src={`/images/${image}`}
                alt="Inspiration cadeau Moments Précieux"
                className="image-hover h-full w-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
