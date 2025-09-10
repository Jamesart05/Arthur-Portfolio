import React, { useState } from 'react';

const Footer = () => {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [status, setStatus] = useState('');

    const handleChange = (e) => {
        setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('Sending...');

        try {
        const res = await fetch('https://formspree.io/f/mldljkak', {
            method: 'POST',
            headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
            },
            body: JSON.stringify(formData),
        });

        const data = await res.json();

        if (res.ok) {
            setStatus('Message sent successfully!');
            setFormData({ name: '', email: '', message: '' });
        } else {
            setStatus(data.error || 'Something went wrong.');
        }
        } catch (error) {
        setStatus('Failed to send message.');
        }
    };

    return (
        <>
            <footer className="w-full pt-8 static bottom-0 flex flex-col items-center justify-center">
                <h2 className="text-center text-5xl font-[400] relative inline-block mx-auto mb-8">Contact <span className="block w-20 h-[3px] bg-amber-300 mx-auto mt-2"></span></h2>
                <form onSubmit={handleSubmit}  className="flex flex-col gap-4">
                    <label htmlFor="name">Name</label>
                    <input
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="p-4 border w-[24rem] h-12 rounded-[.5rem]"
                        type="text"
                    />

                    <label htmlFor="email">Email</label>
                    <input
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="p-4 border w-[24rem] h-12 rounded-[.5rem]"
                        type="email"
                    />

                    <label htmlFor="message">Message</label>
                    <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        className="p-4 border w-[24rem] h-36 rounded-[.5rem]"
                    ></textarea>

                    <div className="w-full flex justify-end">
                        <button
                        type="submit"
                        className="bg-amber-300 w-24 h-12 border rounded-[.6rem] font-medium cursor-pointer hover:bg-white hover:border-black"
                        >
                        Send
                        </button>
                    </div>

                    {status && <p className="text-sm text-gray-600">{status}</p>}
                </form>
                <div className="text-center mt-8 mb-[-6rem]">
                    <div className="flex gap-4 mt-8">
                        <a href="https://linkedin.com/in/chukwuka-arthur-894247296" rel="noopener noreferrer"target="_blank" className=""><img className='w-12' src="/src/assets/icons8-linkedin-60.png" alt="linkedin" /></a>
                        <a href="https://github.com/Jamesart05" rel="noopener noreferrer"target="_blank" className=""><img className='w-12' src="/src/assets/icons8-github-60.png" alt="github" /></a>
                        <a href="https://medium.com/@chukwukachukwuebuka4" rel="noopener noreferrer"target="_blank" className=""><img className='w-12' src="/src/assets/icons8-medium-60.png" alt="medium" /></a>
                    </div>
                    <p className="text-[.9rem] text-gray-500 mt-4">Arthur Chukwuka 2025</p>
                </div>
                <img className='w-screen h-48' src="/src/assets/vector.png" alt="" />
            </footer>
        </>
    );
}

export default Footer;