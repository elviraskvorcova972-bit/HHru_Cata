import { createSlice } from "@reduxjs/toolkit"
import type { PayloadAction } from "@reduxjs/toolkit"

type Vacancy = {
    id: string;
};

type VacanciesState = {
    items: Vacancy[],
    loading: boolean,
    error: string | null,
    page: number,
    perPage: number,
    search: string,
    selectedArea: string | null,
    skills: string[],
}

const initialState: VacanciesState = {
    items: [],
    loading: false,
    error: null,
    page: 1,
    perPage: 10,
    search: '',
    selectedArea: null,
    skills: ['TypeScript', 'React', 'Redux'],
}

const vacanciesSlice = createSlice({
    name:'vacancies',
    initialState,
    reducers: {
        setPage:(state, action: PayloadAction<number>) => {
            state.page = action.payload
        },
        setSearch:(state, action: PayloadAction<string>) => {
            state.search = action.payload
        },
        setSelectedArea:(state, action: PayloadAction<string | null> ) => {
            state.selectedArea = action.payload
        },
        addSkill:(state, action: PayloadAction<string>) => {
            const newSkill = action.payload.trim();
            
            if(!newSkill) return;

            if(state.skills.includes(newSkill)) return;

            state.skills.push(newSkill)
        },
        removeSkill:(state, action: PayloadAction<string>) => {
            state.skills = state.skills.filter((skill) => skill !== action.payload)
        }
    }
})

export const {
    setPage,
    setSearch,
    setSelectedArea,
    addSkill,
    removeSkill
} = vacanciesSlice.actions;

export default vacanciesSlice.reducer