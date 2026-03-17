import React from "react";
import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";

function Footer() {
  const [contact] = React.useState([
    {
      id: 1,
      icon: "/src/assets/images/icon-phone.svg",
      title: "+1-543-123-4567",
    },
    {
      id: 2,
      icon: "/src/assets/images/icon-email.svg",
      title: "example@gmail.com",
    },
  ]);

  const [links] = React.useState([
    "About Us",
    "Jobs",
    "Press",
    "Blog",
    "Contact Us",
    "Terms",
    "Privacy",
  ]);

  const [socials] = React.useState([
    {
      id: 1,
      icon: "Facebook",
    },
    {
      id: 2,
      icon: "Twitter",
    },
    {
      id: 3,
      icon: "Instagram",
    },
  ]);

  return (
    <section className="bg-[#0c1524] pt-[320px] md:pt-[200px] pb-25 text-white">
      <div className="container mx-auto px-4">
        <a href="/">
          <img
            src="/src/assets/images/logo.svg"
            alt="logo-img"
            className="w-[175px] h-[66px] object-contain"
          />
        </a>

        <div className="mt-8 flex justify-between flex-wrap flex-col md:flex-row gap-8">
          <div className="flex items-start gap-3.5 w-[340px] max-w-full">
            <img
              src="/src/assets/images/icon-location.svg"
              alt="location"
              className="w-[18px] h-[18px] object-contain"
            />
            <p className="font-normal text-sm tracking-[0.8px]">
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Similique, ipsam laudantium quia ipsum eius placeat officiis
              doloremque, ratione deserunt quo quaerat perspiciatis provident
              vitae odit dolorum est eos velit? Impedit!
            </p>
          </div>

          <div>
            {contact.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-3.5 mt-4 w-[340px] max-w-full"
              >
                <img
                  src={item.icon}
                  alt="icon"
                  className="w-[18px] h-[18px] object-contain"
                />
                <p className="font-normal text-sm tracking-[0.8px]">
                  {item.title}
                </p>
              </div>
            ))}
          </div>

          <ul className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {links.map((link) => (
              <li key={link}>
                <a href={`/${link.toLowerCase().replace(/\s+/g, "-")}`}>
                  {link}
                </a>
              </li>
            ))}
          </ul>

          <ul className="flex justify-center gap-4 w-full md:w-auto">
            {socials.map((social) => (
              <li key={social.id}>
                <a href="/" className="group">
                  <div className="w-10 h-10 flex items-center justify-center border border-white rounded-full">
                    {social.icon === "Facebook" && (
                      <FaFacebookF className="group-hover:text-blue-600 transition-all duration-200" />
                    )}
                    {social.icon === "Twitter" && (
                      <FaTwitter className="group-hover:text-blue-600 transition-all duration-200" />
                    )}
                    {social.icon === "Instagram" && (
                      <FaInstagram className="group-hover:text-pink-500 transition-all duration-200" />
                    )}
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default Footer;