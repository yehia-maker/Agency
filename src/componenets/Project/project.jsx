import R1 from '../../assets/Home/R1 (1).png'
import R2 from '../../assets/Home/R1 (2).png'
import R3 from '../../assets/Home/R1 (3).png'
import R4 from '../../assets/Home/R1 (4).png'
import p1 from '../../assets/Project/p1.png'
import p2 from '../../assets/Project/p2.png'


export default function Project() {

    return (
        <>
            <section className="h- mt-7 mb-7 pt-7 overflow-hidden">
                <div className=' mt-8  py-9 mb-4 h-36 bg-black mx-4 flex items-center justify-center rounded-2xl px-3 text-center'>
                    <h1 className='text-4xl text-white font-serif '>Our Protofolio</h1>
                </div>
                <div className="md:grid md:grid-cols-2 mt-6 md:gap-x-9">
                    <figure className='mt-6 me-3'>
                        <img src={R3} alt="" className='w-3/4 md:w-3/5 mx-auto md:me-0 ' />
                        <figcaption className='mt-1 text-center'>
                            <h2 className='text-lg font-semibold'>Web UI design</h2>
                            <p className='text-gray-700'>Creative Ui design</p>
                        </figcaption>
                    </figure >
                      <figure className='mt-6 ms-3'>
                        <img src={R2} alt="" className='w-3/4 md:w-3/5 mx-auto md:ms-0' />
                        <figcaption className='mt-1 text-center md:text-justify '>
                            <h2 className='text-lg font-semibold'>Web UI design</h2>
                            <p className='text-gray-700'>Creative Ui design</p>
                        </figcaption>
                    </figure >
                    <figure className='mt-6 me-3'>
                        <img src={R1} alt="" className='w-3/4 md:w-3/5 mx-auto md:me-0 ' />
                        <figcaption className='mt-1 text-center'>
                            <h2 className='text-lg font-semibold'>Web UI design</h2>
                            <p className='text-gray-700'>Creative Ui design</p>
                        </figcaption>
                    </figure >
                     <figure className='mt-6 ms-3'>
                        <img src={R4} alt="" className='w-3/4 md:w-3/5 mx-auto md:ms-0' />
                        <figcaption className='mt-1 text-center md:text-justify'>
                            <h2 className='text-lg font-semibold'>Web UI design</h2>
                            <p className='text-gray-700'>Creative Ui design</p>
                        </figcaption>
                    </figure >
                    <figure className='mt-6 me-3'>
                        <img src={p1} alt="" className='w-3/4 md:w-3/5 mx-auto md:me-0 ' />
                        <figcaption className='mt-1 text-center'>
                            <h2 className='text-lg font-semibold'>Web UI design</h2>
                            <p className='text-gray-700'>Creative Ui design</p>
                        </figcaption>
                    </figure >
                     <figure className='mt-6 ms-3'>
                        <img src={p2} alt="" className='w-3/4 md:w-3/5 mx-auto md:ms-0' />
                        <figcaption className='mt-1 text-center md:text-justify'>
                            <h2 className='text-lg font-semibold'>Web UI design</h2>
                            <p className='text-gray-700'>Creative Ui design</p>
                        </figcaption>
                    </figure >

                </div>

            </section>

            <section className='w-3/4 mt-7 py-7 right-section mb-4 bg-gray-700 mx-auto rounded-2xl px-3 text-center'>
                <h1 className='text-4xl text-white font-serif'>Enough talk, let's get to work</h1>
                <button type="submit" class="text-black bg-white ms-5 mt-5 hover:bg-gray-100 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-full text-sm w-3/4  sm:w-auto px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">Get in touch</button>

            </section>
        </>
    )
}