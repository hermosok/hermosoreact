const Contact = () => {
    return (
        <section id="contact" className="contact">
            <div className="container">
                <h2 className="section-title">Contact Me</h2>
                <div className="contact-content">
                    <div className="contact-info">
                        <div className="contact-item">
                            <div className="contact-icon">📱</div>
                            <div>
                                <h3>Phone</h3>
                                <p>09391486134</p>
                            </div>
                        </div>
                        <div className="contact-item">
                            <div className="contact-icon">✉️</div>
                            <div>
                                <h3>Email</h3>
                                <p>kristinehermoso30@gmail.com</p>
                            </div>
                        </div>
                        <div className="contact-item">
                            <div className="contact-icon">📍</div>
                            <div>
                                <h3>Address</h3>
                                <p>Danao, Cebu City</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
export default Contact;