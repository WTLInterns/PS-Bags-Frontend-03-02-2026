import {
  FaInstagram,
  FaFacebookF,
  FaWhatsapp,
  FaEnvelope,
  FaYoutube,
  FaLinkedinIn,
  FaPinterestP,
  FaQuora,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#fff5ec] text-[#6f5a46] pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">

        {/* GRID */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">

          {/* CONNECT WITH US */}
          <div>
            <h4 className="text-xs tracking-widest text-black mb-6">
              CONNECT WITH US
            </h4>
            <div className="flex flex-wrap gap-4 text-black">
              <FaInstagram />
              <FaFacebookF />
              <FaWhatsapp />
              <FaEnvelope />
              <FaYoutube />
              <FaLinkedinIn />
              <FaPinterestP />
              <FaQuora />
            </div>

            {/* NEWSLETTER */}
            <div className="mt-10">
              <h4 className="text-xs tracking-widest text-black mb-4">
                NEWSLETTER
              </h4>
              <h3 className="font-serif text-xl text-[#b58b5d] mb-2">
                Join our Newsletter
              </h3>
              <p className="text-sm text-[#8c6f55] mb-4">
                Get the updates first. Signup to receive content that's tailored
                for you by us.
              </p>

              <input
                type="email"
                placeholder="abcd@gmail.com"
                className="w-full border border-gray-300 rounded-md px-4 py-2 mb-3 text-sm focus:outline-none"
                suppressHydrationWarning
              />
              <button className="w-full border border-[#6f5a46] rounded-md py-2 text-sm hover:bg-[#6f5a46] hover:text-white transition">
                Sign Me Up!
              </button>
            </div>
          </div>

          {/* COMPANY */}
          <div>
            <h4 className="text-xs tracking-widest text-black mb-6">
              COMPANY
            </h4>
            <ul className="space-y-3 text-sm">
              <li>About Us</li>
              <li>Gallery</li>
              <li>Ready To Ship Gifts</li>
              <li>Anniversary Gifts</li>
              <li>Gift Cards</li>
            </ul>
          </div>

          {/* HELP */}
          <div>
            <h4 className="text-xs tracking-widest text-black mb-6">
              HELP
            </h4>
            <ul className="space-y-3 text-sm">
              <li>Become a Vendor</li>
              <li>Return and Refund Policy</li>
              <li>Terms & Conditions</li>
              <li>Privacy Policy</li>
              <li>Shipping</li>
              <li>Make Your Own Hamper</li>
              <li>Terms of Service</li>
              <li>Refund policy</li>
            </ul>
          </div>

          {/* CONNECT */}
          <div>
            <h4 className="text-xs tracking-widest text-black mb-6">
              CONNECT
            </h4>
            <ul className="space-y-3 text-sm">
              <li>Contact Us</li>
              <li>Vendor</li>
              <li>Blog</li>
              <li>Case Studies</li>
              <li>Join Our Team</li>
              <li>Sitemap</li>
              <li>Track Your Order</li>
              <li>Search</li>
            </ul>
          </div>

        </div>

        {/* BOTTOM */}
        <div className="mt-16 text-center text-xs text-[#8c6f55]">
          © {new Date().getFullYear()} All rights reserved.
        </div>

      </div>

      {/* WhatsApp Floating Button */}
      <div className="fixed bottom-6 right-6 flex items-center gap-2">
        <span className="bg-white px-3 py-1 text-sm rounded shadow">
          Hey, Let's Chat
        </span>
        <div className="bg-green-500 text-white p-3 rounded-full shadow-lg">
          <FaWhatsapp size={22} />
        </div>
      </div>
    </footer>
  );
}
