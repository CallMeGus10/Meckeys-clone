import footer1 from "../assets/others/footer1.svg";
import footer2 from "../assets/others/footer2.svg";
import footer3 from "../assets/others/footer3.svg";
import footer4 from "../assets/others/footer4.svg";
import facebook from "../assets/others/facebook.svg";
import twitter from "../assets/others/twitter.svg";
import insta from "../assets/others/insta.svg";
import linkedin from "../assets/others/linkedin.svg";
import discord from "../assets/others/discord.svg";
import youtube from "../assets/others/youtube.svg";

function Footer() {
  return (
    <footer className="bg-[#111] px-5 py-10 text-white">
        <div>
            <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-4">
                <div>
                <h3 className="mb-1 text-lg font-semibold">
                    About Us
                </h3>

                <ul className="space-y-2 text-sm">
                    <li>
                    <a href="#" className="hover:text-gray-400">
                        Grow With Us
                    </a>
                    </li>

                    <li>
                    <a href="#" className="hover:text-gray-400">
                        Our Brands
                    </a>
                    </li>

                    <li>
                    <a href="#" className="hover:text-gray-400">
                        Careers
                    </a>
                    </li>

                    <li>
                    <a href="#" className="hover:text-gray-400">
                        Blogs
                    </a>
                    </li>
                </ul>
                </div>


                <div>
                <h3 className="mb-1 text-lg font-semibold">
                    Authenticity
                </h3>

                <ul className="space-y-2 text-sm">
                    <li>
                    <a href="#" className="hover:text-gray-400">
                        Sustainability
                    </a>
                    </li>

                    <li>
                    <a href="#" className="hover:text-gray-400">
                        E-Waste Management
                    </a>
                    </li>

                    <li>
                    <a href="#" className="hover:text-gray-400">
                        FAQs
                    </a>
                    </li>
                </ul>
                </div>


                <div>
                <h3 className="mb-1 text-lg font-semibold">
                    Terms and Conditions
                </h3>

                <ul className="space-y-2 text-sm">
                    <li>
                    <a href="#" className="hover:text-gray-400">
                        Privacy Policy
                    </a>
                    </li>

                    <li>
                    <a href="#" className="hover:text-gray-400">
                        Return and Cancellation
                    </a>
                    </li>

                    <li>
                    <a href="#" className="hover:text-gray-400">
                        Warranty and RMA Policy
                    </a>
                    </li>
                </ul>
                </div>


                <div>
                <h3 className="mb-1 text-lg font-semibold">
                    Connect With Us
                </h3>

                <div className="flex gap-5 text-xl mt-3">
                    <a href="#" aria-label="Facebook">
                        <img src={facebook} alt="" className="w-10"/>
                    </a>

                    <a href="#" aria-label="Twitter">
                        <img src={twitter} alt="" className="w-10"/>
                    </a>

                    <a href="#" aria-label="Instagram">
                        <img src={insta} alt="" className="w-10"/>
                    </a>

                    <a href="#" aria-label="LinkedIn">
                        <img src={linkedin} alt="" className="w-10"/>
                    </a>

                    <a href="#" aria-label="Discord">
                        <img src={discord} alt="" className="w-10"/>
                    </a>

                    <a href="#" aria-label="YouTube">
                        <img src={youtube} alt="" className="w-10"/>
                    </a>
                </div>

                <h3 className="mt-3 text-lg font-semibold">
                    Arixa Website
                </h3>
                </div>
            </div>
        </div>
        <div className="flex flex-col md:flex-row justify-between mx-auto max-w-[1400px]">
            <div className="max-w-[300px]">
                <p className="text-sm font-medium mt-10">© MECKEYS LLP - Mechanical Keyboards and E-Sports Accessories</p>
            </div>
            <div className="flex gap-2 items-center mt-8">
                <img src={footer1} alt="" className="w-10 h-8 bg-gray-300 border-5 border-gray-300 rounded-sm"/>
                <img src={footer2} alt="" className="w-10 h-8 bg-gray-300 border-5 border-gray-300 rounded-sm"/>
                <img src={footer3} alt="" className="w-10 h-8 bg-gray-300 border-5 border-gray-300 rounded-sm"/>
                <img src={footer3} alt="" className="w-10 h-8 bg-gray-300 border-5 border-gray-300 rounded-sm"/>
                <img src={footer4} alt="" className="w-10 h-8 bg-gray-300 border-5 border-gray-300 rounded-sm"/>
            </div>
        </div>
    </footer>
  );
}

export default Footer;