import styles from './SearchBar.module.scss'
import poisk from '../../image/poisk.png'

export type SearchBarProps = {
    search: string,
    onSearchChange:(value: string) => void,
}

export function SearchBar ({search, onSearchChange,}: SearchBarProps) {
    
    return(
        <div className={styles.searchInput}>
            <div className={styles.inputWrapper}>
                <img className={styles.inputPoisk} src={poisk} alt="поиск" />
                <input
                    className={styles.input}
                    type="text"
                    value={search}
                    onChange={(e) => onSearchChange(e.target.value)}
                    placeholder='Должность или название компании'
                />
            </div>
            <button className={styles.searchButton}>Найти</button>
        </div>
    )
}