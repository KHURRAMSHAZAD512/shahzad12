export default function Home() {
  return (
    <div className="bg-gray-100 text-gray-900">
      {/* Navigation */}
      <nav className="bg-blue-600 text-white p-4 flex gap-6 justify-center sticky top-0">
        <a href="#home" className="hover:underline">Home</a>
        <a href="#about" className="hover:underline">About</a>
        <a href="#contact" className="hover:underline">Contact</a>
      </nav>

      {/* Home Section */}
      <section id="home" className="min-h-screen flex flex-col items-center justify-center">
        <h1 className="text-4xl font-bold mb-4">Welcome to Home Page</h1>
        <img 
          src="/khurram.jpg" 
          alt="Home Section Image" 
          className="w-20 rounded-lg shadow-lg mb-4"
        />
        <p className="text-lg">ai engineer</p>
      </section>

      {/* About Section */}
      <section id="about" className="min-h-screen flex flex-col items-center justify-center bg-gray-200">
        <h1 className="text-4xl font-bold mb-4">About Us</h1>
        <img 
          src="/khurram.jpg" 
          alt="About Section Image" 
          className="w-25 rounded-lg shadow-lg mb-4"
        />
        <p className="text-lg">this is a about page</p>
      </section>

      {/* Contact Section */}
      <section id="contact" className="min-h-screen flex flex-col items-center justify-center">
        <h1 className="text-4xl font-bold mb-4">Contact Us</h1>
        <img 
          src="/khurram.jpg" 
          alt="Contact Section Image" 
          className="w-60 rounded-lg shadow-lg mb-4"
        />
        <p className="text-lg">this is a contact page</p>
      </section>
    </div>
  );
}
