
const Biography = ({imageUrl}) => {
  return (
    <div className="container biography">
      <div className="banner">
         <img className="bio-img" src={imageUrl} alt="about img"/>
      </div>
      <div className="banner">
        <p> Biography </p>
        <h3> Who we are</h3>
        <p>
          Smart Care Medical Institute is a modern healthcare institution committed to providing reliable and 
          quality medical services to patients from diverse communities. The institute focuses on delivering care 
          with professionalism, compassion, and integrity, ensuring that every patient receives attention in 
          a safe and respectful environment.
        </p>
        <p>
          The institute is supported by a team of qualified doctors, nurses, and healthcare professionals who work
           collaboratively to provide effective diagnosis, treatment, and preventive care. Their expertise and
            dedication play a key role in maintaining high standards of medical practice and patient satisfaction.
        </p>
        <p>Smart Care Medical Institute is equipped with well-maintained medical facilities and follows 
          standardized healthcare procedures to ensure accurate and efficient medical services.
        </p>
        <p>
          Patient-centered care remains the core philosophy of the institute. Smart Care emphasizes transparent 
          communication, ethical practices, and personalized attention to address the unique healthcare needs of 
          each individual and family.
        </p>
      </div>
        
    </div>
  )
}

export default Biography