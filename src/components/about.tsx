import ResponsiveAppBar from "./navbar.jsx";
import '../index.css';
import Footer from "./footer.tsx";
const AboutPage = () => {
  return (
    <>
    <ResponsiveAppBar />
      <h1 className="about-h1">About Us Page</h1>
      <p className="about-details">This is About us page.This page tells about us.</p>
      <Footer />
    </>
  );
}
export default AboutPage;