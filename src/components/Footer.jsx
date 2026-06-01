import React from 'react'

const Footer = () => {
  return (
    <footer className="bg-[#000000] text-[#FAFAFA] pt-20 pb-10 px-[2%] mt-20">
      <div className="footer flex flex-col gap-10 md:flex-row md:justify-between">
        <div className="part1 flex flex-col items-center gap-3">
          <h2 className="text-3xl font-bold">Exclusive</h2>
          <p className="text-xl">Subscribe</p>
          <p>Get 10% off your first order</p>
          <form>
            <label className="flex border border-white w-fit py-1 rounded ">
              <input
                className="outline-0 px-3"
                type="text"
                placeholder="Enter the email"
              />
              <button href="">
                {" "}
                <img src="/images/submit.png" alt="" />
              </button>
            </label>
          </form>
        </div>
        {/* PART2 */}
        <div className="part2 flex flex-col items-center gap-3">
          <h2 className="text-3xl ">Support </h2>
          <p className="  ml-[20%] mr-[10%] text-center self-center justify-self-center">
            111 Bijoy sarani, Islamabad, DH 1515, Pakistan.
          </p>
          <p className="text-xl">amir.raza537918@gmail.com</p>
          <p>+92 325-6184849</p>
        </div>

        {/* PART3 */}
        <div className="part2 flex flex-col items-center gap-3">
          <h2 className="text-3xl ">Account </h2>
          <p className="">My Account</p>
          <p className="text-xl">Cart</p>
          <p>Wishlist</p>
          <p>Shop</p>
        </div>

        {/* PART4 */}
        <div className="part2 flex flex-col items-center gap-3">
          <h2 className="text-3xl ">Quick Link </h2>
          <p className="">Privacy Policy</p>
          <p className="text-xl">Terms Of Use</p>
          <p>FAQ</p>
          <p>Contact</p>
        </div>

        {/* PART5 */}
        <div className="part2 flex flex-col items-center gap-4">
          <h2 className="text-3xl ">Download App </h2>
          <p className="opacity-60">Save $3 with App New User Only</p>
          <div className="images flex">
            <div className="left">
              <img src="/images/Qr .png" alt="" />
            </div>
            <div className="right">
              <img src="/images/googleplay.png" alt="" />
              <img src="/images/appstore.png" alt="" />
            </div>
          </div>
          <div className="logos flex gap-4">
            <img src="/images/facebook.png" alt="" />
            <img src="/images/twitter.png" alt="" />
            <img src="/images/insta.png" alt="" />
            <img src="/images/linkedin.png" alt="" />
          </div>
          <p>FAQ</p>
        </div>
      </div>
      {/* part6 */}
      <div className="part6 text-center opacity-40">
        <p>&copy; Copyright Rimel 2022. All right reserved</p>
      </div>
    </footer>
  );
}

export default Footer
