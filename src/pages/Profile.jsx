import Img from '../assets/hermoso.jpg';
const Profile = () => {
    return (
        <section id="profile" className="profile">
            <div className="container">
                <div className="profile-content">
                    <div className="profile-image">
                        <div className="avatar">
                            <img src={Img} alt="" />
                        </div>
                    </div>
                    <div className="profile-text">
                        <h1 className="profile-name">Hermoso Kristine</h1>
                        <p className="profile-title">Web Design Enthusiast</p>
                        <p className="profile-subtitle">BSIT - Information Technology Student</p>
                        <p className="profile-university">Cebu Technological University</p>
                    </div>
                </div>
            </div>
        </section>
    );
};
export default Profile;