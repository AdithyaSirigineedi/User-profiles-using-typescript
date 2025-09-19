import ResponsiveAppBar from "./navbar.jsx";
import '../index.css';
import Footer from './footer.tsx';
const EventsPage = () => {
  return (
    <>
    <ResponsiveAppBar />
      <h1 className="events-h1">Events Page</h1>
      <p className="events-details">Details about upcoming events will be displayed here.</p>
      <Footer />
    </>
  );
}
export default EventsPage;