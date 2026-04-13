import standOutD from "../assets/images/desktop/image-stand-out.jpg";
import photographyD from "../assets/images/desktop/image-photography.jpg";
import transformD from "../assets/images/desktop/image-transform.jpg";
import graphicD from "../assets/images/desktop/image-graphic-design.jpg";

import standOutM from "../assets/images/mobile/image-transform.jpg";
import photographyM from "../assets/images/mobile/image-photography.jpg";
import transformM from "../assets/images/mobile/image-transform.jpg";
import graphicM from "../assets/images/mobile/image-graphic-design.jpg";

function SecondSection() {
  return (
    <section>
      <div className="grid grid-cols-1 md:grid-cols-2 ">
        <div className="flex items-center py-20 px-16">
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Transform your <br /> brand
            </h2>
            <p className="text-gray-500 mb-8 leading-relaxed">
              We are a full-service creative agency specializing in helping
              brands grow fast. Engage your clients through compelling visuals
              that do most of the marketing for you.
            </p>
            <button className="font-bold uppercase text-sm relative">
              LEARN MORE
              <span className="absolute bottom-0 left-0 w-full h-2 bg-yellow-300 opacity-50 rounded-full -z-10 "></span>
            </button>
          </div>
        </div>

        <div>
          <img
            src={transformD}
            alt="image-transform"
            className="w-full h-full object-cover"
          />
        </div>

        <div>
          <img
            src={standOutD}
            alt="image-standout"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="flex items-center py-20 px-16 ">
          <div>
            <h2 className="md:text-4xl font-bold text-gray-900 mb-6">
              Stand out to the right audience{" "}
            </h2>
            <p className="text-gray-800 mb-8 leading-relaxed">
              Using a collaborative formula of designers, researchers,
              photographers, videographers, and copywriters, we’ll build and
              extend your brand in digital places.
            </p>
            <button className="relative text-sm font-bold uppercase">
              Learn more
              <span className="absolute w-full bottom-0 left-0 h-2 bg-red-300 opacity-50 rounded-full -z-10"></span>
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2">
        <div className="relative">
          <img src={graphicD} className="w-full h-full object-cover" />
          <div className="absolute bottom-0 left-0 right-0 text-center p-16">
            <h2 className="text-gray-900 font-bold text-3xl mb-4 md:text-3xl">
              Graphic Design
            </h2>
            <p className="leading-relaxed text-gray-800">
              Great design makes you memorable. We deliver artwork that
              underscores your brand message and captures potential clients’
              attention.
            </p>
          </div>
        </div>

        <div className="relative">
          <img src={photographyD} className="w-full h-full object-cover" />
          <div className="absolute right-0 bottom-0 left-0 text-center p-16">
            <h2 className="text-gray-800 font-bold mb-4 md:text-3xl ">
              Photography
            </h2>
            <p className="leading-relaxed text-gray-800">
              Increase your credibility by getting the most stunning,
              high-quality photos that improve your business image.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default SecondSection;
