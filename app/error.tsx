"use client"
import Image from "next/image"
import { ReactElement } from "react"
import styles from "./error.module.css"
import errorImage from "@/app/assets/illustrations/icons8-not-found-100.png"
type Props={
    error:Error & {digest?: string}
    reset:()=>void
}

export default function Error({error , reset}: Props): ReactElement{
    return(
        <div className={styles["error"]}>
            <div className={styles.writings}>
                        <div className={styles["status-code"]}>بد بخت شدیم رفت !!!</div>
                        <h1>یک خطای غیر منتظره رخ داده است!</h1>
                        <p>با عرض پوزش ، لطفا با تیم پشتیبانی تماس بگیرید.</p>

            </div>
            <div className={styles.visuals}>
                <Image src={errorImage} alt="" />
            </div>
            <div className={styles.actions}>
                <button onClick={reset}>تلاش مجدد</button>
            </div>
             <div className={styles.trace}>
                <details>
                    <summary>لاگ خطا</summary>
                    <pre dir="ltr">{error.stack}</pre>
                </details>
            </div>
        </div>
    )
}