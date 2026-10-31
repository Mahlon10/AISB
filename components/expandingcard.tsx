export default function ExpandingCard() {
  const items = [
    {
      label: "Jitter",
      link: "https://jitter.video/",
    },
    {
      label: "Jasper",
      link: "https://jasperai.au/",
    },
    {
      label: "Pomelli",
      link: "https://labs.google.com/pomelli/about/",
    },
    {
      label: "Startup.ai",
      link: "https://www.startup.ai/",
    },
  ];

return (
    <div className="flex h-[254px] w-[210px] gap-[5px] rounded p-[0.4em]">
        {items.map((item) => (
          <a
            key={item.label}
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex-1 overflow-hidden rounded border border-white bg-[#111923] transition-all duration-500 hover:flex-[4] flex items-center justify-center cursor-pointer"
          >
            <span className="min-w-[14em] rotate-[-90deg] px-2 py-2 text-center uppercase tracking-[0.1em] text-white transition-transform duration-500 group-hover:rotate-0">
              {item.label}
            </span>
          </a>
        ))}
</div>
  );
}
