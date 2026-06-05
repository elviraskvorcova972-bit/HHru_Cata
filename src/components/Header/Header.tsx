import logo from "../../image/logo.png"
import user from '../../image/user.png'
import styles from './Header.module.scss'

export function Header() {

    return(
        <header className={styles.header}>
            <div className={styles.header_hh}>
                <div className={styles.title}>
                    <img className={styles.header_logo} src={logo} alt="логотип hh" />
                    <h1 className={styles.hh_title}>.FrontEnd</h1>
                </div>
                <a href="url" className={styles.header_title}>
                    Вакансии FE
                </a>
            </div>
            <a href="url" className={styles.header_dop}>
                <div className={styles.info}>
                    <img src={user} alt="" />
                    <h3>Обо мне</h3>
                </div>
                 <div>

                 </div>
            </a>
        </header>
    )
}