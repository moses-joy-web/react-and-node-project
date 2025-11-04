import React from "react";
import MainNavBar from "../../Components/Navbar/MainNavBar";

const AboutUs = () => {
  return (
    <>
     <MainNavBar />
        <div className="min-h-screen bg-gray-100 py-10">
      <div className="container mx-auto px-4">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800">About Us</h1>
          <p className="mt-4 text-gray-600 text-lg">
            Discover our passion for sneakers and how we bring the latest and greatest styles to
            you.
          </p>
        </div>

        {/* Company Overview Section */}
        <section className="mb-12">
          <div className="flex flex-col lg:flex-row items-center gap-10">
            <div className="lg:w-1/2">
              <img
                src="https://images.pexels.com/photos/2364579/pexels-photo-2364579.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Sneaker Collection"
                className="rounded-lg shadow-lg w-full"
              />
            </div>
            <div className="lg:w-1/2">
              <h2 className="text-3xl font-bold text-gray-800 mb-4">Who We Are</h2>
              <p className="text-gray-600 leading-relaxed">
                We are a team of sneaker enthusiasts committed to providing the best footwear for
                sneakerheads everywhere. Whether you're looking for the latest drops or timeless
                classics, we've got you covered. Our goal is to connect people with the sneakers
                they love.
              </p>
            </div>
          </div>
        </section>

        {/* Mission, Vision, and Values Section */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white shadow-md p-6 rounded-lg text-center">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Our Mission</h3>
            <p className="text-gray-600">
              To bring you the trendiest sneakers and ensure your shopping experience is seamless
              and satisfying.
            </p>
          </div>
          <div className="bg-white shadow-md p-6 rounded-lg text-center">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Our Vision</h3>
            <p className="text-gray-600">
              To be the go-to sneaker store, recognized globally for quality products and
              outstanding customer service.
            </p>
          </div>
          <div className="bg-white shadow-md p-6 rounded-lg text-center">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Our Values</h3>
            <p className="text-gray-600">
              We believe in authenticity, style, and customer satisfaction. Every pair we sell is
              carefully selected to meet our high standards.
            </p>
          </div>
        </section>

        {/* Meet the Team Section */}
        <section>
          <h2 className="text-3xl font-bold text-gray-800 text-center mb-8">Meet the Team</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((member) => (
              <div
                key={member}
                className="bg-white shadow-md p-6 rounded-lg text-center hover:shadow-lg transition"
              >
                <img
                  src="https://images.pexels.com/photos/19577243/pexels-photo-19577243/free-photo-of-woman-posing-among-shoes.jpeg?auto=compress&cs=tinysrgb&w=600"
                  alt={`Team Member ${member}`}
                  className="w-24 h-24 rounded-full mx-auto mb-4"
                />
                <h3 className="text-lg font-bold text-gray-800">Team Member {member}</h3>
                <p className="text-gray-600">Sneaker Specialist</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
    </>

  );
};

export default AboutUs;
