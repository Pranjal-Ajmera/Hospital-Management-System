
const Hero = ({title, imageUrl}) => {
  return (
    <div className="hero container">
        <div className="banner">
            <h1>{title}</h1>
            <p>
                Smart Care Medical Institute is a trusted healthcare center committed to providing quality 
                medical services with compassion and care. The institute offers comprehensive healthcare solutions
                 supported by experienced medical professionals, modern facilities, and patient-centric practices. 
                 With a strong focus on safety, reliability, and excellence, Smart Care Medical Institute aims to 
                 deliver accessible and efficient healthcare services to the community.
            </p>
        </div>
        <div className="banner">
            <img src={imageUrl} alt="hero" className="animated-image"/>
            <span>
                <img src="/images/vector.jpg" alt="vector" className="hero-vector "/>
            </span>
        </div>
    </div>
  )
}

export default Hero