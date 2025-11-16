import { faLocation, faMailBulk, faPhone } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function Contactus() {
    return (
        <>
            <section className="md:flex md:justify-center md:h-screen md:items-center ">
                <div className="left-section mt-7 pt-6 md:w-1/2">
                    <h2 className="text-black font-semibold text-4xl md:text-5xl mt-7 mb-3 ms-1">Let's talk</h2>
                    <p className="text-gray-700 ms-2">we collaborate with thousands of creators enterpreneurs and complete legends</p>
                    <div className="icons">
                        <div className="icon-1 flex mt-5 ms-4 border-t-2 pt-5">
                            <FontAwesomeIcon icon={faMailBulk} className="bg-black text-white rounded-full p-3 text-lg h-5 w-5" />
                            <div className="content ms-3">
                                <h2 className="font-semibold text-lg">Our email</h2>
                                <p className="text-gray-800">hello@example.com</p>
                            </div>
                        </div>
                        <div className="icon-2 flex mt-5 ms-4">
                            <FontAwesomeIcon icon={faPhone} className="bg-black text-white rounded-full p-3 text-lg h-5 w-5" />
                            <div className="ms-3">
                                <h2 className="font-semibold text-lg">Call us</h2>
                                <p className="text-gray-800">+123 456 7992</p>
                            </div>
                        </div><div className="icon-3 flex mt-5 ms-4  border-b-2 pb-5">
                            <FontAwesomeIcon icon={faLocation} className="bg-black text-white rounded-full p-3 text-lg h-5 w-5" />
                            <div className="ms-3">
                                <h2 className="font-semibold text-lg">Find us</h2>
                                <p className="text-gray-800">Open Google Maps</p>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="form-section bg-gray-100 mt-7 md:w-1/2 rounded-xl p-3  ">
                    <form class=" mx-auto w mt-11 p-5" >
                        <div className="md:flex md:gap-x-4 md:mb-7">
                            <div class="relative z-0 w-3/4 mb-5 group  mx-auto">
                                <input type="text" name="Fname" id="Fname" class="block py-2.5 px-0 w-full mx-auto text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer mt-2" placeholder=" " required />
                                <label for="Fname" class="peer-focus:font-medium absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-9 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 ">First name</label>
                            </div>

                            <div class="relative z-0 w-3/4 mb-5 group mx-auto">
                                <input type="text" name="Lname" id="Lname" class="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer mt-2" placeholder=" " required />
                                <label for="Lname" class="peer-focus:font-medium absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-9 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 ">Last name</label>
                            </div>
                        </div>
                        <div className="md:flex md:gap-x-4 md:mb-7">
                            <div class="relative z-0 w-3/4 mb-5 group mx-auto">
                                <input type="email" name="email" id="email" class="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer" placeholder=" " required />
                                <label for="email" class="peer-focus:font-medium absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-8 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">Email</label>
                            </div>
                            <div class="relative z-0 w-3/4 mb-5 group mx-auto">
                                <input type="text" name="phone" id="phone" class="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer" placeholder=" " required />
                                <label for="phone" class="peer-focus:font-medium absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-8 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">Phone</label>
                            </div>
                        </div>
                        <div class="relative z-0 w-3/4 md:w-full mb-5 group mx-auto">
                            <input type="text" name="message" id="message" class="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer" placeholder=" " required />
                            <label for="message" class="peer-focus:font-medium absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-8 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">Message</label>
                        </div>


                        <button type="submit" class="text-white md:mt-5 ms-9 md:ms-0 bg-black hover:bg-gray-900 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-3xl text-sm w-1/4 sm:w-auto md:px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">Submit now</button>

                    </form>
                </div>
            </section>
            <section className="h-[500px] w-full mt-10 px-2">
                <iframe
                    title="Google Maps"
                    className="w-full h-1/2 rounded-2xl shadow-lg "
                    loading="lazy"
                    allowFullScreen
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d110495.60678695136!2d31.210931!3d30.044420!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1458410d1e00b1b3%3A0x8bb9a43d7b6f7c9e!2sCairo%2C%20Egypt!5e0!3m2!1sen!2seg!4v1696771293000!5m2!1sen!2seg"
                ></iframe>
            </section>

        </>
    )
}