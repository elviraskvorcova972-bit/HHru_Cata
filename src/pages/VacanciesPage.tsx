import { Header } from "../components/Header/Header"
import styles from "./VacanciesPage.module.scss"
import { VacanciesList } from "../components/VacanciesList/VacanciesList"
import { SearchBar } from "../components/SearchBar/SearchBar"
import { VacanciesPagination } from "../components/VacanciesPagination/VacanciesPagination"
import { SidebarFilters } from "../components/SidebarFilters/SidebarFilters"
import { useDispatch, useSelector } from "react-redux"
import type { RootState } from "../app/store"
import {
    addSkill,
    removeSkill,
    setSearch,
    setSelectedArea,
} from '../features/vacancies/vacanciesSlice'

export function VacanciesPage() {
    const dispatch = useDispatch();
    const search = useSelector((state: RootState) => state.vacancies.search);
    const selectedArea = useSelector((state: RootState) => state.vacancies.selectedArea);
    const skills = useSelector((state: RootState) => state.vacancies.skills)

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
                        <SearchBar
                        search={search}
                        onSearchChange={(value) => dispatch(setSearch(value))}
                        />
                    </div>
                </div>
                <div className={styles.contentSection}>
                    <div className={styles.sidebar}>
                        <SidebarFilters
                        skills={skills}
                        selectedArea={selectedArea}
                        onAreaChange={(value) => dispatch(setSelectedArea(value))}
                        onAddSkill={(skill) => dispatch(addSkill(skill))}
                        onRemoveSkill={(skill) => dispatch(removeSkill(skill))}
                        />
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