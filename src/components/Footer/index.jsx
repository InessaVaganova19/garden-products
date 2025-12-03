import React from "react";
import styles from "./index.module.css";
import ContactCard from "../ContactCard";
import NelzagramIcon from "../NelzagramIcon";
import WhatsAppIcon from "../WhatsAppIcon";
import SectorHeader from "../SectorHeader";

function Footer() {
    return (
        <div className="container">
            <SectorHeader title="Contact"></SectorHeader>
            <div className={styles.contactCards}>
                <ContactCard label="Phone">+7 (499) 350-66-04</ContactCard>
                <ContactCard label="Socials">
                    <div className={styles.icons}>
                        <NelzagramIcon />
                        <WhatsAppIcon />
                    </div>
                </ContactCard>
                <ContactCard label="Address">
                    Dubininskaya Ulitsa, 96, Moscow, Russia, 115093
                </ContactCard>
                <ContactCard label="Working Hours">24 hours a day</ContactCard>
            </div>
            <img className={styles.map} src="/map.png" alt="Map" />
        </div>
    );
}

export default Footer;
