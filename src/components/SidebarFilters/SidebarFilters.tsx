import styles from './SidebarFilters.module.scss'
import plus from '../../image/plus.png'
import { useState } from 'react'
import crest from '../../image/crest.png'
import mappin from '../../image/mappin.png'


export type SidebarFiltersProps = {
    skills?: string[]
    selectedArea: string | null
    onAreaChange: (value: string | null) => void
    onAddSkill: (skill: string) => void
    onRemoveSkill: (skill: string) => void
}

export function SidebarFilters({ 
    skills = [],
    selectedArea,
    onAreaChange,
    onAddSkill,
    onRemoveSkill,
}: SidebarFiltersProps) {

    const [skillInput, setSkillInput] = useState('') 

    function handleAddSkill() {
        const trimmedSkill = skillInput.trim()
        if(trimmedSkill.length === 0) {
            return
        }
        onAddSkill(trimmedSkill)
        setSkillInput('')
    }

    return(
        <div className={styles.filtersContainer}>
            <div className={styles.skillsBlock}>
                <p>
                    Ключевые навыки
                </p>
                <div className={styles.blockInput}>
                    <input
                        className={styles.filterInput}
                        type="text"
                        value={skillInput}
                        onChange={(e) => setSkillInput(e.target.value)}
                        onKeyDown={(e) => {
                            if(e.key === 'Enter') {
                                handleAddSkill();
                            }
                        }}
                        placeholder='Навыки'
                    />
                    <button
                        className={styles.button}
                        type='button'
                        onClick={handleAddSkill}
                    >
                    <img src={plus} alt="плюс" />
                    </button>
                </div>
            </div>
            <div className={styles.skillList}>
                <ul>
                {skills.map((skill) => (
                    <li key={skill}>
                        <span>{skill}</span>
                        <button type='button' onClick={()=> onRemoveSkill(skill)}>
                            <img src={crest} alt='удалить навык'/>
                        </button>
                    </li>
                ))}
                </ul>
            </div>
            <div className={styles.cityBlock}>
                <div>
                    <img className={styles.mapIcon} src={mappin} alt="геопозиция" />
                </div>
                <select
                    className={styles.geoSelect}
                    value={selectedArea ?? ''}
                    onChange={(e) => onAreaChange(e.target.value === '' ? null : e.target.value)}
                >
                    <option value=''>Все города</option>
                    <option value="1">Москва</option>
                    <option value="2">Санкт-Петербург</option>
                </select>
            </div>
        </div>
    )
}