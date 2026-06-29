import { ReactElement } from "react";

import Image from "next/image";
import Link from "next/link";

import styles from './FooterComponent.module.css'

import certificateLogo from "@/app/assets/logo/cetificate.svg";
import enamadLogo from "@/app/assets/logo/enamad.png";
import idkLogo from "@/app/assets/logo/idk.svg";

import MingcuteLinkedinFill from "@/icons/MingcuteLinkedinFill";
import MingcuteTelegramFill from "@/icons/MingcuteTelegramFill";
import MingcuteYoutubeFill from "@/icons/MingcuteYoutubeFill";
import MingcuteTwitterFill from "@/icons/MingcuteTwitterFill";
import MingcuteFacebookFill from "@/icons/MingcuteFacebookFill";
import MingcuteInstagramFill from "@/icons/MingcuteInstagramFill";

export default function FooterComponent(): ReactElement{
    return (
        <footer className={styles.footer}>
            <div className={styles.writings}>
                <div className={styles.logo}>دکتر من </div>
                <p className={styles.description}>
                    تجربه مشاوره آنلاین و دریافت نوبت از بهترین پزشکان و بیمارستان های ایران
                </p>
            </div>
          <div className={styles.visuals}>
            <ul className={styles.certifications}>
        <li>
        <Link href="#">
            <Image src={idkLogo} alt="IDK Logo" width={50} height={50} />
        </Link>
        </li>
        <li>

        <Link href="#">
            <Image src={certificateLogo} alt="Certificate Logo" width={50} height={50}/>
        </Link>
        </li>
        <li>
            <Link href="#">
                 <Image src={enamadLogo} alt="Enamad Logo" width={60} height={50} />
            </Link>
        </li>
            </ul>
            <ul className={styles.socials}>
                <li>
                    <Link href="#" target="_blank">
                    <MingcuteLinkedinFill/>
                    
                    </Link>
                </li>
                 <li>
                    <Link href="#" target="_blank">
                    <MingcuteTelegramFill/>
                    
                    </Link>
                </li>
                 <li>
                    <Link href="#" target="_blank">
                    <MingcuteFacebookFill/>
                    </Link>
                </li>
                 <li>
                    <Link href="#" target="_blank">
                    <MingcuteTwitterFill/>
                    </Link>
                </li>
                 <li>
                    <Link href="#" target="_blank">
                    <MingcuteYoutubeFill/>
                    </Link>
                </li>
                 <li>
                    <Link href="#" target="_blank">
                    <MingcuteInstagramFill/>
                    </Link>
                </li>
            </ul>
          </div>
            <p className={styles.copy}>
                تمامی حقوق مادی و معنوی این وبسایت ، خدمات و محتوای مربوط به آن متعلق به من میباشد !
            </p>
        </footer>
    )
}