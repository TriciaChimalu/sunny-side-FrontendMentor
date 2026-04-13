import milkbottles from "../assets/images/image-gallery-milkbottles.jpg";
import orange from "../assets//images/image-gallery-orange.jpg";
import cone from "../assets//images/image-gallery-cone.jpg";
import sugar from "../assets//images/image-gallery-sugarcubes.jpg";

function Gallery() {
  return (
    <section>
      <div className="grid grid-cols-2 md:grid-cols-4">
        <img src={milkbottles} className="w-full hfull object-cover" />
        <img src={orange} className="w-full hfull object-cover" />
        <img src={cone} className="w-full hfull object-cover" />
        <img src={sugar} className="w-full hfull object-cover" />
      </div>
    </section>
  );
}
export default Gallery;
