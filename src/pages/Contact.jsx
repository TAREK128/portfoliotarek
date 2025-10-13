// src/pages/Contact.jsx
import '../styles/Contact.css';
import { useState } from 'react';
import emailjs from 'emailjs-com';
import contactImg from '../imag/Contact.WebP';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // معلومات EmailJS الخاصة بك
    const serviceID = 'service_5ngc00j';
    const templateID = 'template_du2g60n';
    const userID = 'P8vNVJWzX5zjoYTJL';

    const templateParams = {
      name: formData.name,
      email: formData.email,
      message: formData.message
    };

    emailjs.send(serviceID, templateID, templateParams, userID)
      .then((response) => {
        console.log('SUCCESS!', response.status, response.text);
        setSubmitted(true);
        setError('');
        setFormData({ name: '', email: '', message: '' });
      }, (err) => {
        console.error('FAILED...', err);
        setError('Erreur lors de l’envoi du message. Veuillez réessayer.');
      });
  };

  return (
    <div className="contact">
      
      <div className="contact-image">
        <img src={contactImg} alt="Contact Tarek" />
      </div>

      <h2>Contactez-moi</h2>

      {submitted && (
        <p className="success">
          Merci pour votre message ! Je vous répondrai bientôt.
        </p>
      )}
      {error && <p className="error">{error}</p>}

      <form onSubmit={handleSubmit}>
        <label>
          Nom :
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Email :
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Message :
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
          />
        </label>

        <button type="submit">Envoyer</button>
      </form>
    </div>
  );
}

export default Contact;
