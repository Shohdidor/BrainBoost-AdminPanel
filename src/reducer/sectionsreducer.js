import { createSlice } from "@reduxjs/toolkit"
import { editSections, getAllSections, postSections } from "../api/api"


const initialState = {
    sectionsData : [],
    loading : false 
}

export const SectionSlice = createSlice ( { 
    name : "sections",
    initialState,
    reducers : {
    },
    extraReducers : ( builder ) => {
        builder . 
        addCase ( getAllSections . pending , ( state ) => {
            state . loading = true
        })
        . addCase ( getAllSections . fulfilled , ( state , action ) => {
            state . loading = false ,
            state . sectionsData = action . payload
        })
        . addCase ( getAllSections . rejected , ( state ) => {
            state . loading = false
        })
        . addCase ( postSections . pending , ( state ) => {
            state . loading = true
        })
        . addCase ( postSections . fulfilled , ( state , action ) => {
            state . loading = false ,
            state . sectionsData . push ( action . payload )
        })
        . addCase ( postSections . rejected , ( state ) => {
            state . loading = false
        })
        .addCase ( editSections . pending , ( state ) => {
            state . loading = true 
        })
         .addCase ( editSections . fulfilled , ( state ) => {
            state . loading = false 
        })
        .addCase ( editSections . rejected , ( state ) => {
            state . loading = false 
        })
    }
})

export const SectionsReducer = SectionSlice.reducer 