import { useEffect, useRef, useState } from "react";

export default function Header() {
  const [links] = useState(["Features", "Team", "SignIn"]);
  const headerRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        headerRef.current.style.background = "#0c1524";
        headerRef.current.style.padding = "20px 0";
      }else{
        headerRef.current.style.background = "transparent";
        headerRef.current.style.padding = "60px 0";
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header
      ref={headerRef}
      className="pt-12.5 fixed top-0 left-0 w-full z-50 transition-all duration-300"
    >
      <div className="container mx-auto flex justify-between items-center gap-7.5 sm:gap-0 flex-col sm:flex-row px-4">
        <a href="/">
          <img src="/src/assets/images/logo.svg" alt="Logo" />
        </a>

        <nav>
          <ul className="flex items-center gap-6">
            {links.map((link) => (
              <li key={link}>
                <a
                  href={`/${link.toLowerCase()}`}
                  className="text-white opacity-[0.9] hover:opacity-[1] hover:underline transition-opacity duration-200"
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}