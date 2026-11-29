import ContactForm from './ContactForm';
import ContactInfo from './ContactInfo';
import { useContent } from '@/context/ContentContext';

export default function Contact() {
  const { home } = useContent();
  const { contact } = home;

  return (
    <section className="navy contact pt-s" id="contacto">
      <div className="wrap">
        <h2>{contact.title}</h2>
        <p>{contact.intro}</p>
        <div className="grid">
          <ContactForm />
          <ContactInfo />
        </div>
      </div>
    </section>
  );
}
