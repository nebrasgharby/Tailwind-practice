import FeatureCard from "./FeatureCard"; // adjust path if needed

function Feature() {
  const items = [
    {
      id: 1,
      icon: "/src/assets/images/icon-access-anywhere.svg",
      title: "Connect with friends and family",
      desc: "Share updates, photos, and videos with your loved ones.",
    },
    {
      id: 2,
      icon: "/src/assets/images/icon-collaboration.svg",
      title: "Discover new content",
      desc: "Explore a wide range of content and connect with like-minded individuals.",
    },
    {
      id: 3,
      icon: "/src/assets/images/icon-any-file.svg",
      title: "Stay informed",
      desc: "Get real-time updates on news, events, and trends.",
    },
    {
      id: 4,
      icon: "/src/assets/images/icon-security.svg",
      title: "Security you can trust",
      desc: "Get real-time updates on news, events, and trends.",
    }

  ];

  return (
    <section className="pb-30">
      <div className="container ">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-[100px] w-[865px] mx-auto max-w-full">
          {items.map((item) => (
            <FeatureCard
              key={item.id}
              icon={item.icon}
              title={item.title}
              desc={item.desc}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Feature;