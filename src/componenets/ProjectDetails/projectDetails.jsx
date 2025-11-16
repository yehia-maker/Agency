import p1 from "../../assets/ProductDetails/p1.png"
import p2 from "../../assets/ProductDetails/p (1).png"
import p3 from "../../assets/ProductDetails/p (2).png"
import p4 from "../../assets/ProductDetails/p (3).png"
import R1 from '../../assets/Home/R1 (1).png'
import R2 from '../../assets/Home/R1 (2).png'
import R3 from '../../assets/Home/R1 (3).png'

export default function ProjectDetails() {

    return (
        <>
            <section className="mt-8 py- h-screen pt-7 p bg-red-900 ">
                <figure className=" b-5">
                    <img src={p1} alt="" className="  " />
                    <figcaption className="absolute bottom-0 left-0 right-0 translate-y-full flex mx-4 justify-center items-center z-20  mb-6 ">
                        <div className="div bg-black mx-3 p-3 rounded-xl">
                            <h2 className="text-white font-semibold">Category:</h2>
                            <h5 className="text-white">Cloud solution</h5>
                        </div>
                        <div className="div bg-black p-3 rounded-xl">
                            <h2 className="text-white font-semibold">Client</h2>
                            <h5 className="text-white">BrightMedia Solutions</h5>
                        </div>
                        <div className="div bg-black mx-3 p-3 rounded-xl">
                            <h2 className="text-white font-semibold">Date:</h2>
                            <h5 className="text-white">August 23, 2024</h5>
                        </div>
                        <div className="div bg-black  p-3 rounded-xl">
                            <h2 className="text-white font-semibold">Location:</h2>
                            <h5 className="text-white">49 Depot Road</h5>
                        </div>
                    </figcaption>
                </figure>
            </section>
            <section className="mt-7 pt-7">
                <h2 className="mt-4 ms-4 font-serif text-xl">13. The challenge</h2>
                <p className="ms-4">
                    When our power of choice is untrammeled and when nothing prevents us from being able to do what we like best, every pleasure is to be welcomed and every pain avoided. But in certain circumstances and owing to the claims of duty or the obligations of business it will frequently occur that pleasures have to be repudiated and annoyances accepted. The wise man therefore always holds in these matters to this principle of selection: he rejects pleasures to secure other greater pleasures, or else he endures pains to avoid worse pains.
                </p>
                <h2 className="mt-4 ms-4 font-serif text-xl">02. The Solution </h2>

                <p className="ms-4">
                    Temporibus autem quibusdam et aut officiis debitis aut rerum necessitatibus saepe eveniet ut et voluptates repudiandae sint et molestiae non recusandae. Itaque earum rerum hic tenetur a sapiente delectus, ut aut reiciendis voluptatibus maiores alias consequatur aut perferendis doloribus asperiores repellat.
                    One who avoids a pain that produces no resultant pleasure.
                    laborious physical exercise.
                    One who avoids a pain that produces no resultant
                    which of us ever undertakes laborious
                    Avoids pleasure itself, because it is.
                </p>
                <h2 className="mt-4 ms-4 font-serif text-xl"> 03. The Result</h2>
                <p className="ms-4">

                    Because it is pain, but because occasionally circumstances occur in which toil and pain can procure him some great pleasure. To take a trivial example, which of us ever undertakes laborious physical exercise, except to obtain some advantage from it? But who has any right to find fault with a man who chooses to enjoy a pleasure that has no annoying consequences, or one who avoids a pain that produces no resultant pleasure?"
                    When our power of choice is untrammeled and when nothing prevents us from being able to do what we like best, every pleasure is to be welcomed and every pain avoided. But in certain circumstances and owing to the claims of duty or the obligations of business it will frequently occur that pleasures have to be repudiated and annoyances accepted. The wise man therefore always holds in these matters to this principle of selection: he rejects pleasures to secure other greater pleasures, or else he endures pains to avoid worse pains.     </p>

            </section>
            <section className="md:flex md:gap-x-5 md:justify-between mt-5 md:items-center">
                <figure>
                    <img src={p2} alt="" className="mx-auto my-5 w-3/4" />
                </figure>
                <figure>
                    <img src={p3} alt="" className="mx-auto my-5 w-3/4" />
                </figure> <figure>
                    <img src={p4} alt="" className="mx-auto my-5 w-3/4" />
                </figure>

            </section>
            <section className="mt-6">
                <h2 className="text-black font-serif text-3xl text-center mb-6">Recent Project </h2>
                <div className="md:flex">
                    <figure className='mt-6 me-3'>
                        <img src={R3} alt="" className='w-3/4 mx-auto  ' />
                        <figcaption className='mt-1 text-center md:text-justify ms-6 ps-7'>
                            <h2 className='text-lg font-semibold'>Web UI design</h2>
                            <p className='text-gray-700'>Creative Ui design</p>
                        </figcaption>
                    </figure >
                    <figure className='mt-6 ms-3 '>
                        <img src={R2} alt="" className='w-3/4  mx-auto ' />
                        <figcaption className='mt-1 text-center md:text-justify ms-6 ps-7 '>
                            <h2 className='text-lg font-semibold'>Web UI design</h2>
                            <p className='text-gray-700'>Creative Ui design</p>
                        </figcaption>
                    </figure >
                    <figure className='mt-6 me-3'>
                        <img src={R1} alt="" className='w-3/4 mx-auto' />
                        <figcaption className='mt-1 text-center md:text-justify ms-6 ps-7'>
                            <h2 className='text-lg font-semibold'>Web UI design</h2>
                            <p className='text-gray-700'>Creative Ui design</p>
                        </figcaption>
                    </figure >
                </div>
            </section>
        </>
    )
}