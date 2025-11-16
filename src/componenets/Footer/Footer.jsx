import { Link } from "react-router-dom";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMailForward, faPhone } from "@fortawesome/free-solid-svg-icons";

export default function Footer(){
    return (
      <>
      <section>
        <div className="grid grid-cols-5 mt-5 pt-5 bg-black overflow-hidden py-7">
           <div className="col-span-2  w-full">
            <div className="md:flex md:flex-col md:items-center md:justify-center">
              <h2 className="text-white text-3xl font-serif text-center pt-6 me-5 pe-3 mt-3  ">Canavix</h2>
            <p className="text-white">we provides the ultimate solution</p>
            <p className="text-white">for your inline store and all the </p>
            <p className="text-white">healthcare needs</p>
            </div>
            {/* <div className="icons flex">
              <FontAwesomeIcon icon={}/>

            </div> */}
          </div>
          <div className=" ">
            <h2 className="ms-3 text-2xl text-white font-semibold ">Pages</h2>
            <ul className="list-disc list-outside ms-3 text-white ">
             <Link to={'/home'}><li className="py-1 w-fit rounded-lg px-2">home</li></Link>
             <Link to={'/shop'}><li className="py-1 w-fit rounded-lg px-2">shop</li></Link>
             <Link to={'/contactus'}><li className="py-1 w-fit rounded-lg px-2">contactus</li></Link>
             <Link to={'/aboutus'}><li className="py-1 w-fit rounded-lg px-2">AboutUs</li></Link>
            </ul>

          </div>
           <div className="col--3 ">
            <h2 className="ms-2 text-2xl text-white font-semibold ">Utility Pages</h2>
            <ul>
              <li className="ms-6 mx py-1 text-white">Style Guide</li>
              <li className="ms-6 py-1 text-white">Instructions</li>
              <li className="ms-6 py-1 text-white">Changelog</li>
              <li className="ms-6 py-1 text-white">Licenses</li>
              {/* <li>Link in bio</li>
              <li>Error 494</li>
              <li>Password protected</li> */}
            </ul>
            
          </div>
          
           <div className="col-1  w-full  p-1 ">
            <h2 className="text-white mb-2 font-semibold mt-3">Subscribe</h2>
            <button type="button" class="relative bg-white hover:bg-gray-100 text-justify ps-1  w-full focus:ring-4 focus:ring-blue-300 font-medium rounded-2xl text-sm  py-3  mb-2 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800 text-black">Enter your email here
            <button className=" h-9 bg-black text-white me-1 absolute right-0 top-1   rounded-2xl w-1/3">Subscribe</button>
            </button>

           
          </div>
        </div>
      </section>
      </>
    )
  }