



// import React, { useState } from 'react';
// import { FaPaperPlane, FaRedoAlt } from 'react-icons/fa';
// import emailjs from '@emailjs/browser';
// import './EmailForm.css';

// const EmailForm = () => {
//   const [formData, setFormData] = useState({
//     firstName: '',
//     lastName: '',
//     email: '',
//     message: '',
//   });
//   const [isSending, setIsSending] = useState(false);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData({ ...formData, [name]: value });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     const templateParams = {
//       firstName: formData.firstName,
//       lastName: formData.lastName,
//       email: formData.email,
//       message: formData.message,
//     };

//     setIsSending(true);
//     emailjs
//       .send(
//         'service_xmd0lg2', // Your Service ID
//         'template_hyzmpx5', // Your Template ID
//         templateParams,
//         'VUCnRmeHPAUPr_DTs' // Your Public Key
//       )
//       .then(
//         (response) => {
//           console.log('SUCCESS!', response.status, response.text);
//           alert('Email sent successfully!');
//           setFormData({ firstName: '', lastName: '', email: '', message: '' });
//           setIsSending(false);
//         },
//         (err) => {
//           console.error('FAILED...', err);
//           alert('Failed to send email. Please try again later.');
//           setIsSending(false);
//         }
//       );
//   };

//   const handleReset = () => {
//     setFormData({ firstName: '', lastName: '', email: '', message: '' });
//   };

//   return (
//     <div className="email-container">
//       <h2>Contact Us</h2>
//       <form onSubmit={handleSubmit}>
//         <div className="input-group">
//           <input
//             type="text"
//             name="firstName"
//             placeholder="First Name"
//             value={formData.firstName}
//             onChange={handleChange}
//             required
//           />
//           <input
//             type="text"
//             name="lastName"
//             placeholder="Last Name"
//             value={formData.lastName}
//             onChange={handleChange}
//           />
//         </div>

//         <input
//           type="email"
//           name="email"
//           placeholder="Your Email"
//           value={formData.email}
//           onChange={handleChange}
//           required
//         />

//         <textarea
//           name="message"
//           placeholder="Your Message"
//           rows="6"
//           value={formData.message}
//           onChange={handleChange}
//           required
//         />

//         <div className="button-group">
//           <button type="submit" className="send-btn" disabled={isSending}>
//             <FaPaperPlane /> {isSending ? 'Sending...' : 'Send Message'}
//           </button>
//           <button type="button" className="reset-btn" onClick={handleReset}>
//             <FaRedoAlt /> Reset
//           </button>
//         </div>
//       </form>
//     </div>
//   );
// };

// export default EmailForm;


 import React, { useState } from 'react';
import { FaPaperPlane, FaRedoAlt } from 'react-icons/fa';
import emailjs from '@emailjs/browser';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './EmailForm.css';

const EmailForm = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    message: '',
  });
  const [isSending, setIsSending] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const templateParams = {
      firstName: formData.firstName,
      lastName: formData.lastName,
      email: formData.email,
      message: formData.message,
    };

    setIsSending(true);
    emailjs
      .send(
        'service_xmd0lg2', // Your Service ID
        'template_hyzmpx5', // Your Template ID
        templateParams,
        'VUCnRmeHPAUPr_DTs' // Your Public Key
      )
      .then(
        (response) => {
          console.log('SUCCESS!', response.status, response.text);
          toast.success('Email sent successfully!', {
            position: 'top-center',
            autoClose: 3000,
          });
          setFormData({ firstName: '', lastName: '', email: '', message: '' });
          setIsSending(false);
        },
        (err) => {
          console.error('FAILED...', err);
          toast.error('Failed to send email. Please try again later.', {
            position: 'top-center',
            autoClose: 3000,
          });
          setIsSending(false);
        }
      );
  };

  const handleReset = () => {
    setFormData({ firstName: '', lastName: '', email: '', message: '' });
  };

  return (
    <div className="email-container">
      <ToastContainer />
      <h2>Contact Us</h2>
      <form onSubmit={handleSubmit}>
        <div className="input-group">
          <input
            type="text"
            name="firstName"
            placeholder="First Name"
            value={formData.firstName}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="lastName"
            placeholder="Last Name"
            value={formData.lastName}
            onChange={handleChange}
          />
        </div>

        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <textarea
          name="message"
          placeholder="Your Message"
          rows="6"
          value={formData.message}
          onChange={handleChange}
          required
        />

        <div className="button-group">
          <button type="submit" className="send-btn" disabled={isSending}>
            <FaPaperPlane /> {isSending ? 'Sending...' : 'Send Message'}
          </button>
          <button type="button" className="reset-btn" onClick={handleReset}>
            <FaRedoAlt /> Reset
          </button>
        </div>
      </form>
    </div>
  );
};

export default EmailForm;


