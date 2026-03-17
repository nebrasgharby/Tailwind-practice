import { useState } from 'react'
import TestiCards from './TestiCards'

function Testimonials() {
  const [items] = useState([
    {
      p: "Fylo has improved our team productivity by an order of magnitude. Since making the switch our team has become a well-oiled collaboration machine.",
      name: "Satish Patel",
      title: "Founder & CEO, Huddle",
      icon: "/src/assets/images/profile-1.jpg",
    },
    {
      p: "Fylo has improved our team productivity by an order of magnitude. Since making the switch our team has become a well-oiled collaboration machine.",
      name: "Bruce McKenzie",
      title: "Founder & CEO, Huddle",
      icon: "/src/assets/images/profile-2.jpg",
    },
    {
      p: "Fylo has improved our team productivity by an order of magnitude. Since making the switch our team has become a well-oiled collaboration machine.",
      name: "Iva Boyd",
      title: "Founder & CEO, Huddle",
      icon: "/src/assets/images/profile-3.jpg",
    },
  ])

  return (
    <section className="container relative mx-auto p-4">
      <div className="absolute left-[20px] top-[-30px]">
        <img src="/src/assets/images/bg-quotes.png" alt="Quotes background" />
      </div>

      <div className="pb-[350px] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[30px] place-items-center relative z-10 mx-auto">
        {items.map((item) => (
          <TestiCards
            key={item.name}
            parag={item.p}
            name={item.name}
            title={item.title}
            icon={item.icon}
          />
        ))}
      </div>
    </section>
  )
}

export default Testimonials