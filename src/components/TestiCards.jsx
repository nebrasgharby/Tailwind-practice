
function TestiCards({parag, name, title,icon}) {
  return (
    <div className="bg-[#232e44] text-white flex flex-col p-5 rounded-lg shadow-[8px_8px_1px_8px_#1c202c]">
      <p className="text-sm font-normal tracking-[0.8px]">{parag}</p>
      <div className="flex gap-5 mt-5 ">
        <img src={icon} alt="" className="w-11 h-11 rounded-full object-contain" />
        <div>
            <strong className="block font-bold text-md mb-1">{name}</strong>
            <p className="font-normal text-sm">{title}</p>
        </div>
      </div>
    </div>
  )
}

export default TestiCards
