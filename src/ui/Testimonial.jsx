import emily from "../assets/images/image-emily.jpg";
import thomas from "../assets/images/image-thomas.jpg";
import jennie from "../assets/images/image-jennie.jpg";

function Testimonials() {
  return (
    <section className="mt-12 px-6">
      <h2 className="text-center font-bold text-4xl uppercase text-gray-600 tracking-wider">
        Client Testimonials
      </h2>
      <div className=" flex flex-col items-center justify-center md:flex-row md:justify-between md:align-center  ">
        <div className="text-center m-12 max-w-xs">
          <img
            src={emily}
            className="rounded-full w-16 h-16 mx-auto mb-6 object-cover"
          />

          <p className="text-gray-600 mb-6">
            we put our trust in Sunnyside and they delivered, making sure our
            needs are met and deadlines were always hit
          </p>

          <h3 className="font-bold">Emily R.</h3>
          <p className="text-gray-400 text-sm">Marketing Director</p>
        </div>

        <div className="text-center m-12 max-w-xs">
          <img
            src={thomas}
            className="rounded-full w-16 h-16 mx-auto mb-6 object-cover"
          />

          <p className="text-gray-600 mb-6">
            we put our trust in Sunnyside and they delivered, making sure our
            needs are met and deadlines were always hit
          </p>

          <h3 className="font-bold">Emily R.</h3>
          <p className="text-gray-400 text-sm">Marketing Director</p>
        </div>

        <div className="text-center m-12 max-w-xs">
          <img
            src={jennie}
            className="rounded-full h-16 w-16 mx-auto mb-6 object-cover "
          />

          <p className="text-gray-600 mb-6">
            we put our trust in Sunnyside and they delivered, making sure our
            needs are met and deadlines were always hit
          </p>

          <h3 className="font-bold">Emily R.</h3>
          <p className="text-gray-400 text-sm">Marketing Director</p>
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
