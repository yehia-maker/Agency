import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import home1 from '../../assets/Home/home1.png'
import home2 from '../../assets/Home/home2.png'
import bg1 from '../../assets/Home/bg1.png'
import bg2 from '../../assets/Home/bg2.png'
import man1 from '../../assets/Home/man1.png'
import girl1 from '../../assets/Home/girl1.png'

import R1 from '../../assets/Home/R1 (1).png'
import R2 from '../../assets/Home/R1 (2).png'
import R3 from '../../assets/Home/R1 (3).png'
import R4 from '../../assets/Home/R1 (4).png'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";



import { faLightbulb, faPen } from '@fortawesome/free-solid-svg-icons'




export default function Home() {
    const settings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1
    };
    return (
        <>
            <section className="h bg-black mt-7 pt-7 ">
                <div className="md:flex md:items-center md:justify-center">
                    <div className="left-section mt-5 pt-3 text-center">
                        <h2 className='text-white text-5xl font-serif'>Ready to take your</h2>
                        <h2 className='text-green-400 text-5xl font-serif'>Business Growth</h2>
                        <h2 className='text-white text-5xl font-serif'>to the next level?</h2>
                        <p className='text-white mt-4 ms-3'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Harum nesciunt accusantium natus. Labore, et alias.</p>
                        <button type="submit" class="text-black bg-white hover:bg-gray-100 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-full text-sm w-3/4 mt-3 sm:w-auto px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">start your free trial</button>
                        <h6>Trusted by Leading Brands</h6>
                        {/* icons */}

                    </div>
                    <div className="right-section mb-4 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.11)_30%,rgba(0,0,0,1)_80%)]">
                        <figure className='md:p-7 '>
                            <img src={home1} alt="" className='w-3/4  mx-auto md:p-6 border-x-green-400 bor rounded-full p-3 border ' />
                        </figure>
                    </div>
                </div>

            </section>
            {/* our services */}
            <section className='bg-white mb-6 '>
                <h5 className='text-green-400 text-center text-lg font-semibold mb-1 mt-5'>Our services</h5>
                <h2 className='text-black text-center text-3xl font-serif'>High-impact services</h2>
                <h2 className='text-black text-center text-3xl font-serif mb-4'>for your business</h2>
                <div className="md:grid md:grid-cols-3 gap-y-3">
                    <div className="card1 group bg-slate-200 hover:scale-105 shadow-lg hover:shadow-xl shadow-gray-300 hover:bg-black hover:text-white rounded-xl py-3 w-3/4 mt-4 mx-auto transition-colors duration-300">
                        <FontAwesomeIcon
                            icon={faPen}
                            className="bg-black text-white rounded-full ms-6 p-4 text-xl my-5 transition-colors duration-300 group-hover:bg-white group-hover:text-black"
                        />
                        <h5 className="text-lg ms-4 font-medium mb-2">Content Marketing</h5>
                        <p className="ms-4">
                            Lorem ipsum dolor sit amet consectetur adipisicing elit. Minima voluptatem praesentium ipsam temporibus, a et.
                        </p>
                    </div>
                    <div className="card1 group bg-slate-200 hover:scale-105 shadow-lg hover:shadow-xl shadow-gray-300 hover:bg-black hover:text-white rounded-xl py-3 w-3/4 mt-4 mx-auto transition-colors duration-300">
                        <FontAwesomeIcon
                            icon={faPen}
                            className="bg-black text-white rounded-full ms-6 p-4 text-xl my-5 transition-colors duration-300 group-hover:bg-white group-hover:text-black"
                        />
                        <h5 className="text-lg ms-4 font-medium mb-2">Graphic Design</h5>
                        <p className="ms-4">
                            Lorem ipsum dolor sit amet consectetur adipisicing elit. Minima voluptatem praesentium ipsam temporibus, a et.
                        </p>
                    </div>
                    <div className="card1 group bg-slate-200 hover:scale-105 shadow-lg hover:shadow-xl shadow-gray-300 hover:bg-black hover:text-white rounded-xl py-3 w-3/4 mt-4 mx-auto transition-colors duration-300">
                        <FontAwesomeIcon
                            icon={faPen}
                            className="bg-black text-white rounded-full ms-6 p-4 text-xl my-5 transition-colors duration-300 group-hover:bg-white group-hover:text-black"
                        />
                        <h5 className="text-lg ms-4 font-medium mb-2">Digital Marketing</h5>
                        <p className="ms-4">
                            Lorem ipsum dolor sit amet consectetur adipisicing elit. Minima voluptatem praesentium ipsam temporibus, a et.
                        </p>
                    </div>
                    <div className="card1 group bg-slate-200 hover:scale-105 shadow-lg hover:shadow-xl shadow-gray-300 hover:bg-black hover:text-white rounded-xl py-3 w-3/4 mt-4 mx-auto transition-colors duration-300">
                        <FontAwesomeIcon
                            icon={faPen}
                            className="bg-black text-white rounded-full ms-6 p-4 text-xl my-5 transition-colors duration-300 group-hover:bg-white group-hover:text-black"
                        />
                        <h5 className="text-lg ms-4 font-medium mb-2">Web design</h5>
                        <p className="ms-4">
                            Lorem ipsum dolor sit amet consectetur adipisicing elit. Minima voluptatem praesentium ipsam temporibus, a et.
                        </p>
                    </div>
                    <div className="card1 group bg-slate-200 hover:scale-105 shadow-lg hover:shadow-xl shadow-gray-300 hover:bg-black hover:text-white rounded-xl py-3 w-3/4 mt-4 mx-auto transition-colors duration-300">
                        <FontAwesomeIcon
                            icon={faPen}
                            className="bg-black text-white rounded-full ms-6 p-4 text-xl my-5 transition-colors duration-300 group-hover:bg-white group-hover:text-black"
                        />
                        <h5 className="text-lg ms-4 font-medium mb-2">IT consulting</h5>
                        <p className="ms-4">
                            Lorem ipsum dolor sit amet consectetur adipisicing elit. Minima voluptatem praesentium ipsam temporibus, a et.
                        </p>
                    </div>
                    <div className="card1 group bg-slate-200 hover:scale-105 shadow-lg hover:shadow-xl shadow-gray-300 hover:bg-black hover:text-white rounded-xl py-3 w-3/4 mt-4 mx-auto transition-colors duration-300">
                        <FontAwesomeIcon
                            icon={faPen}
                            className="bg-black text-white rounded-full ms-6 p-4 text-xl my-5 transition-colors duration-300 group-hover:bg-white group-hover:text-black"
                        />
                        <h5 className="text-lg ms-4 font-medium mb-2">Brand Identity</h5>
                        <p className="ms-4">
                            Lorem ipsum dolor sit amet consectetur adipisicing elit. Minima voluptatem praesentium ipsam temporibus, a et.
                        </p>
                    </div>


                </div>
            </section>
            {/* about us */}
            <section className="flex mditems:center flex-col md:flex-row bg-black mt-6 pt-6 h-screen justify-between">
                <div className="left-section  flex-1">
                    <div className="relative flex justify-center me-6">
                        <img src={bg1} alt="" className="w-3/4 absolute" />
                        <div className="image absolute w-3/4 top-5 right-11">
                            <img src={bg2} alt="" />
                        </div>
                        <div className="image absolute w-3/4 top-9 right-6">
                            <img src={home2} alt="" />
                        </div>
                    </div>
                </div>

                <div className="right-section b py-4 md:flex-1 mt-7">
                    <h5 className="text-green-400 ms-4 text-lg font-semibold mb-1">About us</h5>
                    <h2 className="text-white text-3xl md:text-5xl font-serif ms-4">The core mission</h2>
                    <h2 className="text-white text-3xl md:text-5xl font-serif ms-4">behind all our</h2>
                    <h2 className="text-white text-3xl md:text-5xl font-serif ms-4">work</h2>
                    <p className="text-white text-sm ms-4 mt-3">
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Sapiente, sit officiis ab recusandae distinctio assumenda eos. Repellat ipsam dicta eveniet.
                    </p>
                    <div className="flex gap-x-5">
                        <div className="first">
                            <p className='text-5xl text-green-400 ms-4 font-serif mt-5'>330+</p>
                            <p className='text-white ms-4 mt-1'>Lorem, ipsum.</p>
                        </div>
                        <div className="second">
                            <p className='text-5xl text-green-400 ms-4 font-serif mt-5'>230+</p>
                            <p className='text-white ms-4 mt-1'>Lorem, ipsum.</p>
                        </div>
                    </div>
                    <button type="submit" class="text-black bg-white ms-5 mt-5 hover:bg-gray-100 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-full text-sm w-3/4  sm:w-auto px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">Start Your Free Trial</button>


                </div>
            </section>
            {/* process */}
            <section className='bg-white text-center p-3 py-6'>
                <h5 className="text-green-400 ms-4 text-lg font-semibold mb-1">Process</h5>
                <h2 className="text-black text-3xl md:text-5xl font-serif ms-4">Peocess that moves</h2>
                <h2 className="text-black text-3xl md:text-5xl font-serif ms-4 mb-7">things forward</h2>
                <div className="md:flex md:gap-4 mt-6">
                    <div className="card1 relative mt-8 bg-white border shadow-md shadow-gray-300 w-1/2 rounded-3xl mx-auto py-3 ">
                        <div className="icon flex gap-x-3 absolute top-5 left-1/2 -translate-x-1/2 -translate-y-full">
                            <FontAwesomeIcon icon={faLightbulb} className='bg-black rounded-full h-6 w-6 p-3 text-white' />
                            <h2 className='text-black text-2xl font-serif mt-1'>ideata</h2>
                        </div>
                        <p className='ms-2 mt-1'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Corporis nemo saepe iure fugiat similique iste quae modi inventore quis odio.</p>
                    </div>
                    <div className="card1 relative mt-8 bg-white border shadow-md shadow-gray-300 w-1/2 rounded-3xl mx-auto py-3 ">
                        <div className="icon flex gap-x-3 absolute top-5 left-1/2 -translate-x-1/2 -translate-y-full">
                            <FontAwesomeIcon icon={faLightbulb} className='bg-black rounded-full h-6 w-6 p-3 text-white' />
                            <h2 className='text-black text-2xl font-serif mt-1'>Research</h2>
                        </div>
                        <p className='ms-2 mt-1'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Corporis nemo saepe iure fugiat similique iste quae modi inventore quis odio.</p>
                    </div>
                    <div className="card1 relative mt-8 bg-white border shadow-md shadow-gray-300 w-1/2 rounded-3xl mx-auto py-3 ">
                        <div className="icon flex gap-x-3 absolute top-5 left-1/2 -translate-x-1/2 -translate-y-full">
                            <FontAwesomeIcon icon={faLightbulb} className='bg-black rounded-full h-6 w-6 p-3 text-white' />
                            <h2 className='text-black text-2xl font-serif mt-1'>Create</h2>
                        </div>
                        <p className='ms-2 mt-1'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Corporis nemo saepe iure fugiat similique iste quae modi inventore quis odio.</p>
                    </div>
                    <div className="card1 relative mt-8 bg-white border shadow-md shadow-gray-300 w-1/2 rounded-3xl mx-auto py-3 ">
                        <div className="icon flex gap-x-3 absolute top-5 left-1/2 -translate-x-1/2 -translate-y-full">
                            <FontAwesomeIcon icon={faLightbulb} className='bg-black rounded-full h-6 w-6 p-3 text-white' />
                            <h2 className='text-black text-2xl font-serif mt-1'>Testing </h2>
                        </div>
                        <p className='ms-2 mt-1'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Corporis nemo saepe iure fugiat similique iste quae modi inventore quis odio.</p>
                    </div>
                </div>
            </section>

            {/* Recent shows */}
            <section className='grid grid-cols-4 p-6 gap-5 ' >
                <figure className='col-span-2 '>
                    <img src={R3} alt="" className='w-3/5 ms-auto' />
                    <figcaption className='mt-1 text-center'>
                        <h2 className='text-lg font-semibold'>Web UI design</h2>
                        <p className='text-gray-700'>Creative Ui design</p>
                    </figcaption>
                </figure >
                <figure className='mt-8 pt-7  col-span-2'>
                    <img src={R2} alt="" className='w-3/5 me-auto' />
                    <figcaption className='mt-1 me-auto'>
                        <h2 className='text-lg font-semibold'>To design Digital Strategy</h2>
                        <p className='text-gray-700'>social media marketing</p>
                    </figcaption>
                </figure>
                <figure className=' col-span-2'>
                    <img src={R1} alt="" className='w-3/5 ms-auto' />
                    <figcaption className='mt-1 text-center'>
                        <h2 className='text-lg font-semibold'> UI design</h2>
                        <p className='text-gray-700'>Creative Rebranding for logo</p>
                    </figcaption>
                </figure>
                <figure className='t col-span-2 mt-6 pt-6'>
                    <img src={R4} alt="" className='w-3/5 me-auto ' />
                    <figcaption className='mt-1 me-auto'>
                        <h2 className='text-lg font-semibold'>Web UI design</h2>
                        <p className='text-gray-700'>Creative Ui design</p>
                    </figcaption>
                </figure>

            </section>

            {/* slider */}
            <div className="slider-container p-7">
                <Slider {...settings}>
                    <div className='text-center bg-gray-400 p-2'>
                        <figure className=' '>
                            <img src={man1} alt=""className='mx-auto rounded-full ' />
                        </figure>
                        <p className='text-black font-semibold text-lg '>,,Lorem ipsum dolor sit amet, consectetur adipisicing elit. Enim quidem vel pariatur placeat voluptatem provident rem, ducimus rerum facilis ipsam!</p>
                    <h4 className='font-serif text'>john john</h4>
                    <h6>Ceo</h6>
                    </div>
                     <div className='text-center bg-gray-400 p-2'>
                        <figure className=' '>
                            <img src={girl1} alt=""className='mx-auto rounded-full ' />
                        </figure>
                        <p className='text-black font-semibold text-lg '>,,Lorem ipsum dolor sit amet, consectetur adipisicing elit. Enim quidem vel pariatur placeat voluptatem provident rem, ducimus rerum facilis ipsam!</p>
                    <h4 className='font-serif text'>john john</h4>
                    <h6>Ceo</h6>
                    </div>
                   
                </Slider>
            </div>






        </>
    )
}