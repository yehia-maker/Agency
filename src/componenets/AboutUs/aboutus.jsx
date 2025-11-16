import { faPhone, faStar } from '@fortawesome/free-solid-svg-icons';
import about from '../../assets/Aboutus/about.png'
import about1 from '../../assets/Aboutus/about1.png'
import about2 from '../../assets/Aboutus/about2.png'
import person from '../../assets/Aboutus/person.png'
import man1 from '../../assets/Aboutus/man1.png'
import girl1 from '../../assets/Aboutus/girl1.png'
import girl2 from '../../assets/Aboutus/girl2.png'

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';



export default function AboutUs() {

    return (
        <>
            <section className="bg-black mt-6 pt-6 h-auto mb-6 relative">
                <div className="flex flex-col md:flex-row ">
                    <div className="left-section mt-5 pt-4 text-center">
                        <h5 className="text-white mb-1">Pleasure and so read the was hope</h5>
                        <h2 className="text-white text-6xl font-serif">Ready to take your</h2>
                        <h2 className="text-green-400 text-6xl font-serif">Business Growth</h2>
                        <h2 className="text-white text-6xl font-serif">to the next level?</h2>
                        <p className="text-white mt-4 ms-3">
                            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Harum nesciunt
                            accusantium natus. Labore, et alias.
                        </p>

                        <div className="flex ms-4 items-center mt-5">
                            <figure>
                                <img src={person} alt="" className="w-12 h-12" />
                            </figure>
                            <div className="div">
                                <p className="text-white ms-2 font-semibold">Rated 4.9/5 stars</p>
                                <FontAwesomeIcon icon={faStar} className="text-white" />
                                <FontAwesomeIcon icon={faStar} className="text-white" />
                                <FontAwesomeIcon icon={faStar} className="text-white" />
                                <FontAwesomeIcon icon={faStar} className="text-white" />
                                <FontAwesomeIcon icon={faStar} className="text-white" />
                            </div>
                        </div>
                    </div>

                    <div className="right-section flex-1 relative flex ms-5 items-center mt-5 pb-">
                        <div className="relative w-3/4">
                            <img src={about} alt="" className="w-full relative z-0" />
                            <img
                                src={about1}
                                alt=""
                                className="w-full absolute top-4 left-9 z-10"
                            />
                            <img
                                src={about2}
                                alt=""
                                className="w-full absolute top-9 left-1/4 z-20"
                            />
                        </div>
                    </div>
                </div>
            </section>

            <section className='flex text-black mt-7 justify-center gap-4 px-3  flex-wrap md:flex-nowrap py-7'>
                <div className="first mt-6 w-1/2">
                    <h2 className='font-serif text-4xl'>200+</h2>
                    <h5 className='text-xl font-serif mt-1'>we're a family</h5>
                    <p className='mt-1'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloribus fugit corporis distinctio unde odio iste?</p>

                </div>
                <div className="first mt-6 w-1/2">
                    <h2 className='font-serif text-4xl'>99%</h2>
                    <h5 className='text-xl font-serif mt-1'>Graphic design</h5>
                    <p className='mt-1'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloribus fugit corporis distinctio unde odio iste?</p>

                </div>
                <div className="first mt-6 w-1/2">
                    <h2 className='font-serif text-4xl'>1.5M+</h2>
                    <h5 className='text-xl font-serif mt-1'>Digital Marketing</h5>
                    <p className='mt-1'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloribus fugit corporis distinctio unde odio iste?</p>

                </div>

            </section>

            <section className='mt-6 mb-7 pt-6'>
                <h2 className='text-center text-5xl font-semibold mb-4 pb-4'>Our team</h2>
                <div className="md:flex mt-6">
                    <div className="first w-3/4 mx-auto mb-6 mt-6">
                        <figure className='relative'>
                            <img src={girl1} alt="" />
                            <figcaption className='ms-1'>
                                <h2 className='font-semibold text-xl'>Esther Howards</h2>
                                <h5 className='text-gray-700'>founder & CEO</h5>
                            </figcaption>
                            <div className="icons absolute top-0 right-0 md:right-6 md:top-2 px-4 mt-2">
                                <FontAwesomeIcon icon={faPhone} className='bg-white rounded-full p-2 ms-3' />
                                <FontAwesomeIcon icon={faPhone} className='bg-white rounded-full p-2 ms-3' />
                                <FontAwesomeIcon icon={faPhone} className='bg-white rounded-full p-2 ms-3' />


                            </div>
                        </figure>
                    </div>
                    <div className="second mt-6 w-3/4 mx-auto">
                        <figure className='relative'>
                            <img src={man1} alt="" />
                            <figcaption className='ms-1'>
                                <h2 className='font-semibold text-xl'>Esther Howards</h2>
                                <h5 className='text-gray-700'>founder & CEO</h5>
                            </figcaption>
                            <div className="icons absolute top-0 right-0 px-5 mt-4 md:right-6 md:top-2">
                                <FontAwesomeIcon icon={faPhone} className='bg-white rounded-full p-2 ms-3' />
                                <FontAwesomeIcon icon={faPhone} className='bg-white rounded-full p-2 ms-3' />
                                <FontAwesomeIcon icon={faPhone} className='bg-white rounded-full p-2 ms-3' />


                            </div>
                        </figure>
                    </div>
                    <div className="third w-3/4 mx-auto mt-6">
                        <figure className='relative'>
                            <img src={girl2} alt="" />
                            <figcaption className='ms-1'>
                                <h2 className='font-semibold text-xl'>Esther Howards</h2>
                                <h5 className='text-gray-700'>founder & CEO</h5>
                            </figcaption>
                            <div className="icons absolute top-0 right-0 px-4 mt-2 md:right-6 md:top-2">
                                <FontAwesomeIcon icon={faPhone} className='bg-white rounded-full p-2 ms-3' />
                                <FontAwesomeIcon icon={faPhone} className='bg-white rounded-full p-2 ms-3' />
                                <FontAwesomeIcon icon={faPhone} className='bg-white rounded-full p-2 ms-3' />


                            </div>
                        </figure>
                    </div>
                </div>

            </section>

            <section className='w-3/4 mt-7 py-7 right-section mb-4 bg-gray-700 mx-auto rounded-2xl px-3 text-center'>
                <h1 className='text-4xl text-white font-serif'>Enough talk, let's get to work</h1>
                <button type="submit" class="text-black bg-white ms-5 mt-5 hover:bg-gray-100 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-full text-sm w-3/4  sm:w-auto px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">Get in touch</button>

            </section>



        </>
    )
}