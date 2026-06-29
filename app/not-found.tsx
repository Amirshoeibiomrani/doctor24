// import Image from "next/image";
// import { ReactElement } from "react";
// import GlobalSearchBoxComponent from "./components/global-search-box/global-search-box.component";
import styles from "./not-found.module.css"
// import notFoundImage from "@/app/assets/illustrations/icons8-not-found-100.png"
// export default function NotFound(): ReactElement{
//     return(
//         <div className={styles["not-found"]}>
//             <div className={styles.writings}>
//                         <div className={styles["status-code"]}>404</div>
//                         <h1>صفحه مورد نظر پیدا نشد!</h1>
//                         <p>با عرض پوزش ، لطفا از طریق کادر جستجو ،پزشک  یا مرکز درمانی مورد نظر خود را جستجو کنید .</p>

//             </div>
//             <div className={styles.visuals}>
//                 <Image src={notFoundImage} alt="" width={500}/>
//             </div>
//             <div className={styles.search}>
//                 <GlobalSearchBoxComponent/>
//             </div>
//         </div>
//     )
// }


// app/not-found.tsx
export default function NotFound() {
  return (
    <div className={styles["not-found"]}>
      <svg width="100" height="100" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="10" stroke="gray" strokeWidth="2" fill="none"/>
        <line x1="12" y1="8" x2="12" y2="12" stroke="gray" strokeWidth="2"/>
        <circle cx="12" cy="16" r="1" fill="gray"/>
      </svg>
    </div>
  );
}