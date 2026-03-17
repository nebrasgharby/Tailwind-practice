
function StayProductive() {
  return (
    <section >
        <div className="container grid grid-cols-1 md:grid-cols-2 gap-[30px] place-items-center pb-30 px-4 ">
            <div>
                <img src="/src/assets/images/illustration-stay-productive.png" alt="" />
            </div>
            <div className="text-white">
                <h3 className="font-medium text-[35px] leading-12">
                    Stay productive <br />wherever you are
                </h3>
                <div className="my-4 font-normal text-sm tracking-[0.8px] ">
                    <p className="mb-4"> Lorem ipsum dolor sit amet consectetur adipisicing elit. Dignissimos voluptate autem non incidunt vero unde. Quisquam maxime possimus saepe dignissimos libero iure iste provident ut</p>
                    <p> Lorem ipsum dolor sit amet consectetur adipisicing elit. Dignissimos voluptate autem non incidunt vero unde. Quisquam maxime possimus saepe dignissimos libero iure iste provident ut</p>
                </div>
                <div>
                    <a href="/" className="primary border-b-2 border-primary flex items-center pb-1.5 gap-3.5 w-fit">See how Fylo works
                    <img src="/src/assets/images/icon-arrow.svg" alt="arrow-img" className="w-[20px] h-[20px] animate-pulse object-contain " /> 
                    </a>
                </div>
            </div>
        </div>
    </section>
  )
}

export default StayProductive
