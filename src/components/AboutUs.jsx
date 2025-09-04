import React from "react";

const AboutUs = () => {
  return (
    <div className="bg-gray-100 min-h-screen flex justify-center items-center p-6 ">
      <div className="max-w-4xl bg-white shadow-lg rounded-lg p-8">
        <h2 className="text-3xl font-bold text-blue-600 text-center mb-6">
          About Us
        </h2>

        <p className="text-gray-700 leading-relaxed">
          <span className="font-semibold">The Health, Environmental and Economic Justice (T.H.E. EJ) Lab</span>,
          formerly known as CEEJH Lab, at the University of Maryland School of Public Health, was founded in 2011 by 
          Dr. Sacoby Wilson, a full-time Professor in the Department of Global, Environmental, and Occupational Health (GEOH).
        </p>

        <h3 className="text-xl font-semibold text-gray-800 mt-6">Our Mission</h3>
        <p className="text-gray-700 leading-relaxed">
          T.H.E EJ Lab focuses on engaging highly and differentially exposed populations and underserved communities. 
          We work closely with community-based organizations, environmental advocacy groups, health practitioners, and policymakers 
          at all levels—federal, state, and local—to:
        </p>
        <ul className="list-disc list-inside text-gray-700 mt-2 space-y-2">
          <li>Reduce local contamination</li>
          <li>Improve environmental quality</li>
          <li>Enhance community health and sustainability</li>
        </ul>

        <h3 className="text-xl font-semibold text-gray-800 mt-6">Our History</h3>
        <p className="text-gray-700 leading-relaxed">
          In 2021, to mark its 10-year anniversary, CEEJH Lab relaunched as the Center for Community Engagement, 
          Environmental Justice, and Health (CEEJH). This transformation was driven by the urgent regional, national, 
          and global environmental justice and health issues disproportionately affecting low-wealth Black, Indigenous, 
          and People of Color (BIPOC) communities.
        </p>
        <p className="text-gray-700 leading-relaxed mt-2">
          The challenges posed by the coronavirus pandemic, climate change, and the global movement for Black Lives 
          compelled the CEEJH team to take a leading role in supporting communities affected by racism, colonialism, 
          state-sanctioned violence, and environmental oppression.
        </p>

        <h3 className="text-xl font-semibold text-gray-800 mt-6">Our Evolution</h3>
        <p className="text-gray-700 leading-relaxed">
          In 2024, the CEEJH Center was rebranded as The Health, Environmental and Economic Justice (T.H.E. EJ) Lab. 
          This shift marked a pivotal moment, enabling the establishment of the non-profit organization CEEJH Inc., allowing 
          for a clear division of responsibilities between the two entities.
        </p>

        <div className="text-center mt-8">
          <a
            href="/contact"
            className="bg-blue-500 text-white px-6 py-3 rounded-lg text-lg font-semibold hover:bg-blue-600 transition"
          >
            Get Involved
          </a>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
