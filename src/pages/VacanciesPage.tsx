import { Header } from "../components/Header/Header"
import styles from "./VacanciesPage.module.scss"
import { VacanciesList } from "../components/VacanciesList/VacanciesList"
import { SearchBar } from "../components/SearchBar/SearchBar"
import { VacanciesPagination } from "../components/VacanciesPagination/VacanciesPagination"
import { SidebarFilters } from "../components/SidebarFilters/SidebarFilters"

export function VacanciesPage() {

    return (
        <>
        <Header/>
        <div className={styles.page}>
            
            <main className={styles.page_osnova}>
                <div className={styles.topSection}>
                    <div className={styles.topSection_title}>
                        <h1>Список вакансий
                            <br/> 
                        <span>по профессии Frontend-разработчик</span></h1>
                    </div>
                    <div>
                        <SearchBar/>
                    </div>
                </div>
                <div className={styles.contentSection}>
                    <div className={styles.sidebar}>
                        <SidebarFilters/>
                    </div>
                    <div className={styles.mainContent}>
                        <VacanciesList/>
                        <VacanciesPagination/>
                    </div>
                </div>
            </main>
        </div>
        </>
    )
}