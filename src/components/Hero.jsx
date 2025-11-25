import { IoDiamond, IoLink } from "react-icons/io5";
import Spline from '@splinetool/react-spline';

const Hero = () => {
    return (
        <main className="flex lg:mt-20 flex-col lg:flex-row items-center justify-between min-h-[calc(90vh-6rem)]">

            <div data-aos="fade-right"
                data-aos-offset="300"
                data-aos-easing="ease-in-sine"
                className="max-w-xl ml-[5%] z-10 mt-[90%] md:mt-[60%] lg:mt-0">
                {/* Tag box-with gradient border */}
                <div className="relative w-[95%] sm:w-48 h-10 bg-gradient-to-r from-[#656565] to-[#e99b63] shadow-[0_0_15px_rgba(255, 255, 55, 0.4)] rounded-full">
                    <div className="absolute inset-[3px] bg-black rounded-full flex items-center justify-center gap-1">
                        <IoDiamond />
                        INTRODUCING
                    </div>
                </div>

                {/* Main Heading */}
                <h1 className='text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold tracking-wider my-8'>
                    EMAIL FOR
                    <br />
                    DEVELOPERS
                </h1>

                {/* Description */}
                <p className="text-base sm:text-lg tracking-wider text-gray-400 max-w-[5rem] lg:max-w-[30rem]">
                    The best way to reach humans insted of spam folders, dlever transactional and marketing emails at scale.
                </p>

                {/* Buttons */}
                <div className="flex gap-4 mt-12">
                    <a className="border border-[#2a2a2a] py-4 sm:px-5 rounded-full sm:text-lg text-sm font-semibold tracking-wider transition-all duration-300 hover:bg-[#1a1a1a] flex items-center gap-5" href="">
                        Documentation <IoLink />
                    </a>
                    <a className="border border-[#2a2a2a] py-8 sm:px-10 rounded-full sm:text-lg text-sm font-semibold tracking-wider transition-all duration-500 hover:bg-[#1a1a1a] bg-gray-300 text-black hover:text-white flex items-center gap-5" href="">
                        GetStarted <IoLink />
                    </a>
                </div>
            </div>

            {/* 3D Robot */}
            <Spline data-aos="fade-zoom-in"
                data-aos-easing="ease-in-back"
                data-aos-delay="300"
                data-aos-offset="0"
                data-aos-duration="3000"
                className="absolute lg:top-0 top-[-20%] bottom-0 lg:left-[25%] sm:left-[-2%] h-full" scene="https://prod.spline.design/iVbCm8cQbHl5VDKp/scene.splinecode" />
        </main>
    )
}

export default Hero