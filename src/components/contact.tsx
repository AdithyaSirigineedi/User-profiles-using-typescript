import ResponsiveAppBar from "./navbar.jsx";
import '../index.css';
import Footer from "./footer.tsx";
const ContactPage = () => {
  return (
    <>
    <ResponsiveAppBar />
      <h1 className="contact-h1">Contact Page</h1>
      <p className="contact-details">This is contact page. you can contact at any time.</p>
      <Footer />
    </>
  );
}
export default ContactPage;