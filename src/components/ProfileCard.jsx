import React from 'react';
import { FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa';

const ProfileCard = ({ props }) => {
    return (
        <div className="card shadow-sm" style={{ maxWidth: 320, borderRadius: 16 }}>
            <img
                src={props.image}
                alt={props.name}
                className="card-img-top"
                style={{ objectFit: 'cover', height: 300, borderTopLeftRadius: 16, borderTopRightRadius: 16 }}
            />
            <div className="card-body text-center">
                <h4 className="card-title mb-1">{props.name}</h4>
                <p className="card-text text-muted mb-3" style={{ fontSize: 16 }}>{props.role}</p>
                <div className="d-flex justify-content-center gap-3">
                    <a href="#" aria-label="Twitter" className="text-dark fs-4"><FaTwitter /></a>
                    <a href="#" aria-label="Instagram" className="text-dark fs-4"><FaInstagram /></a>
                    <a href="#" aria-label="LinkedIn" className="text-dark fs-4"><FaLinkedin /></a>
                </div>
            </div>
        </div>
    );
};

export default ProfileCard;
