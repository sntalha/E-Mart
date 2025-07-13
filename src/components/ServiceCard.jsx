import React from 'react'
import styles from './styles/servicecard.module.scss'

export const ServiceCard = ({ props }) => {
    return (
        <div className={`d-flex flex-column align-items-center justify-content-between text-center gap-2 p-3 ${styles.service_card}`}>
            <img src={props.image} alt="" />
            <h5 className="fw-bold">{props.title}</h5>
            <p style={{ fontSize: "15px"}}>{props.description}</p>
        </div>
    )
}
