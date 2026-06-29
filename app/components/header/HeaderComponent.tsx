'use client'
import Link from "next/link";
import styles from './HeaderComponent.module.css'
import { ReactElement } from "react";
import { usePathname } from "next/navigation";
import clsx from "clsx";

export default function HeaderComponent():ReactElement{
    const pathname:string=usePathname()
    return (
        <header className={styles.header}>
            <nav>
        <ul>
                <li>
                    <Link href="/" className={clsx({[styles.active ]: pathname==="/"})}>خانه</Link>
                </li>
                <li>
                    <Link href="/search" className={clsx({[styles.active]: pathname=== "/search"})}>جستجو</Link>
                </li>
        </ul>
            </nav>
            <button className={styles.cta}>ورود | ثبت نام</button>
        </header>
    )
}